import type {
    CansubChannel,
    openChannel as sdkOpenChannel,
} from '@csselectronics/node-client' with { 'resolution-mode': 'import' };
import { CanBusState } from '../../core/enums/CanBusState';
import type { ICanBusAdapter } from '../../core/interfaces/bus/ICanBusAdapter';
import type { CanChannel } from '../../core/models/bus/CanChannel';
import { CanFrame } from '../../core/models/bus/CanFrame';
import type { Disposable } from '../../core/types';
import { ConnectionError } from '../../shared/errors/ConnectionError';
import { Logger } from '../../shared/utils/Logger';

/** Opens a CANsub channel (`openChannel` of `@csselectronics/node-client`, or a fake in unit tests). */
export type CansubOpen = typeof sdkOpenChannel;

const openChannel: CansubOpen = async (options) => {
    // ES module: loaded with import() from this CommonJS build; webpack bundles it.
    const client = await import(/* webpackMode: "eager" */ '@csselectronics/node-client');
    return client.openChannel(options);
};

/**
 * CAN bus adapter for the CSS Electronics CANsub (USB / Ethernet, CAN and CAN FD),
 * using `@csselectronics/node-client`.
 * Channel name: `<address>@<channel>`, e.g. `192.168.1.165@1` or `97622d1f-eth.local@1`.
 */
export class CansubAdapter implements ICanBusAdapter {
    private _state: CanBusState = CanBusState.Disconnected;
    private frameCallbacks = new Set<(frame: CanFrame) => void>();
    private stateCallbacks = new Set<(state: CanBusState) => void>();
    private errorCallbacks = new Set<(error: Error) => void>();
    private channel: CansubChannel | null = null;

    constructor(private readonly open: CansubOpen = openChannel) {}

    get state(): CanBusState {
        return this._state;
    }

    async connect(channel: CanChannel): Promise<void> {
        const match = /^(.+)@([1-4])$/.exec(channel.name.trim());
        if (!match) {
            throw new ConnectionError(
                `Invalid CANsub channel "${channel.name}". Use <address>@<channel>, e.g. 192.168.1.165@1.`,
                'cansub',
            );
        }
        Logger.info(
            `CANsub: connecting to ${channel.name} at ${channel.bitrate} bps${channel.dataBitrate ? ` / data ${channel.dataBitrate} bps (FD)` : ''}`,
        );
        this.setState(CanBusState.Connecting);
        try {
            // txConfirm: the device echoes each transmitted frame, like the virtual adapter's loopback.
            const ch = await this.open({
                host: match[1],
                channel: Number(match[2]),
                bitrate: channel.bitrate,
                dataBitrate: channel.dataBitrate,
                txConfirm: true,
            });
            this.channel = ch;
            ch.on('frames', (frames) => {
                for (const f of frames) {
                    this.notifyFrame(
                        new CanFrame({
                            id: f.arbitration_id,
                            data: f.data,
                            dlc: f.len,
                            isExtended: f.ide,
                            timestamp: f.epoch * 1000,
                            isFd: f.is_fd,
                            isBrs: f.is_brs,
                            isEsi: f.is_esi,
                        }),
                    );
                }
            });
            ch.on('error', (err) => {
                for (const cb of this.errorCallbacks) {
                    cb(err);
                }
            });
            ch.on('close', () => {
                if (this.channel === ch) {
                    this.channel = null;
                    this.setState(CanBusState.Disconnected);
                }
            });
            this.setState(CanBusState.Connected);
            Logger.info('CANsub: connected');
        } catch (err) {
            this.setState(CanBusState.Disconnected);
            throw new ConnectionError(
                `CANsub ${channel.name}: ${err instanceof Error ? err.message : String(err)}`,
                'cansub',
            );
        }
    }

    async disconnect(): Promise<void> {
        Logger.info('CANsub: disconnecting');
        const ch = this.channel;
        this.channel = null;
        await ch?.close();
        this.setState(CanBusState.Disconnected);
    }

    async send(frame: CanFrame): Promise<void> {
        if (this._state !== CanBusState.Connected || !this.channel) {
            throw new ConnectionError('Cannot send: not connected', 'cansub');
        }
        this.channel.send({
            arbitration_id: frame.id,
            is_extended: frame.isExtended,
            is_fd: frame.isFd,
            is_brs: frame.isBrs,
            is_rtr: false,
            data: frame.data,
        });
    }

    onFrameReceived(callback: (frame: CanFrame) => void): Disposable {
        this.frameCallbacks.add(callback);
        return { dispose: () => this.frameCallbacks.delete(callback) };
    }

    onStateChanged(callback: (state: CanBusState) => void): Disposable {
        this.stateCallbacks.add(callback);
        return { dispose: () => this.stateCallbacks.delete(callback) };
    }

    onError(callback: (error: Error) => void): Disposable {
        this.errorCallbacks.add(callback);
        return { dispose: () => this.errorCallbacks.delete(callback) };
    }

    private notifyFrame(frame: CanFrame): void {
        for (const cb of this.frameCallbacks) {
            cb(frame);
        }
    }

    private setState(newState: CanBusState): void {
        this._state = newState;
        for (const cb of this.stateCallbacks) {
            cb(newState);
        }
    }
}
