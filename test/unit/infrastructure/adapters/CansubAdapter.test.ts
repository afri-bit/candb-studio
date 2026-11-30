import * as assert from 'assert';
import { EventEmitter } from 'events';
import { AdapterType } from '../../../../src/core/enums/AdapterType';
import { CanBusState } from '../../../../src/core/enums/CanBusState';
import { CanChannel } from '../../../../src/core/models/bus/CanChannel';
import { CanFrame } from '../../../../src/core/models/bus/CanFrame';
import { AdapterFactory } from '../../../../src/infrastructure/adapters/AdapterFactory';
import {
    CansubAdapter,
    type CansubOpen,
} from '../../../../src/infrastructure/adapters/CansubAdapter';

type OpenOptions = Parameters<CansubOpen>[0];
type OpenedChannel = Awaited<ReturnType<CansubOpen>>;

/** Fake open CANsub channel: records sent frames, closes on request. */
class FakeChannel extends EventEmitter {
    sent: unknown[] = [];
    closed = false;
    send(frame: unknown): void {
        this.sent.push(frame);
    }
    async close(): Promise<void> {
        this.closed = true;
        this.emit('close', { code: 1000, reason: '', byClient: true });
    }
}

/** Fake `openChannel`: records the options and returns a {@link FakeChannel}, or fails with `error`. */
function fakeOpen(error?: Error) {
    const calls: OpenOptions[] = [];
    const channels: FakeChannel[] = [];
    const open: CansubOpen = async (options) => {
        calls.push(options);
        if (error) {
            throw error;
        }
        const ch = new FakeChannel();
        channels.push(ch);
        return ch as unknown as OpenedChannel;
    };
    return { open, calls, channels };
}

const channel = (name: string, dataBitrate?: number) =>
    new CanChannel({ name, adapterType: AdapterType.CANsub, bitrate: 500_000, dataBitrate });

suite('CansubAdapter', () => {
    test('is registered in the AdapterFactory', () => {
        assert.ok(AdapterFactory.getSupportedTypes().includes(AdapterType.CANsub));
        assert.ok(AdapterFactory.create(AdapterType.CANsub) instanceof CansubAdapter);
    });

    test('connect() opens the channel with the bit rate and TX confirmation', async () => {
        const { open, calls, channels } = fakeOpen();
        const a = new CansubAdapter(open);
        await a.connect(channel('192.168.1.165@2'));
        assert.strictEqual(a.state, CanBusState.Connected);
        assert.deepStrictEqual(calls, [
            {
                host: '192.168.1.165',
                channel: 2,
                bitrate: 500_000,
                dataBitrate: undefined,
                txConfirm: true,
            },
        ]);
        await a.disconnect();
        assert.ok(channels[0].closed);
        assert.strictEqual(a.state, CanBusState.Disconnected);
    });

    test('CAN FD passes the data phase bit rate', async () => {
        const { open, calls } = fakeOpen();
        await new CansubAdapter(open).connect(channel('97622d1f-eth.local@1', 2_000_000));
        assert.strictEqual(calls[0].host, '97622d1f-eth.local');
        assert.strictEqual(calls[0].dataBitrate, 2_000_000);
    });

    test('received frames are mapped; send() passes the frame to the channel', async () => {
        const { open, channels } = fakeOpen();
        const a = new CansubAdapter(open);
        await a.connect(channel('192.168.1.165@1'));
        const seen: CanFrame[] = [];
        a.onFrameReceived((f) => seen.push(f));

        const rx = {
            arbitration_id: 0x1abcde01,
            ide: true,
            data: new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]),
            len: 8,
            epoch: 1_700_000_000.5,
            is_fd: false,
            is_brs: false,
            is_esi: false,
        };
        channels[0].emit('frames', [rx]);
        assert.strictEqual(seen.length, 1);
        assert.strictEqual(seen[0].id, 0x1abcde01);
        assert.strictEqual(seen[0].isExtended, true);
        assert.strictEqual(seen[0].timestamp, 1_700_000_000_500);
        assert.deepStrictEqual(Array.from(seen[0].data), [1, 2, 3, 4, 5, 6, 7, 8]);

        await a.send(new CanFrame({ id: 0x123, data: new Uint8Array([0xaa, 0xbb]) }));
        assert.deepStrictEqual(channels[0].sent, [
            {
                arbitration_id: 0x123,
                is_extended: false,
                is_fd: false,
                is_brs: false,
                is_rtr: false,
                data: new Uint8Array([0xaa, 0xbb]),
            },
        ]);
    });

    test('a channel in use or an invalid name is rejected', async () => {
        const { CansubError } = await import('@csselectronics/node-client');
        const busy = new CansubAdapter(
            fakeOpen(new CansubError('CHANNEL_BUSY', 'CAN1 is in use (state "running")')).open,
        );
        await assert.rejects(busy.connect(channel('192.168.1.165@1')), /state "running"/);
        assert.strictEqual(busy.state, CanBusState.Disconnected);
        await assert.rejects(
            new CansubAdapter(fakeOpen().open).connect(channel('can0')),
            /address/,
        );
    });

    test('send() throws when disconnected', async () => {
        await assert.rejects(
            new CansubAdapter(fakeOpen().open).send(
                new CanFrame({ id: 1, data: new Uint8Array() }),
            ),
            /not connected/,
        );
    });
});
