import * as assert from 'assert';
import { EventEmitter } from 'events';
import { AdapterType } from '../../../../src/core/enums/AdapterType';
import { CanBusState } from '../../../../src/core/enums/CanBusState';
import { CanChannel } from '../../../../src/core/models/bus/CanChannel';
import { CanFrame } from '../../../../src/core/models/bus/CanFrame';
import { BridgeCanAdapter } from '../../../../src/infrastructure/adapters/BridgeCanAdapter';

// Grab the real (cached) child_process module so we can swap `spawn` for the
// same module object the adapter resolves via its own `require`.
const childProcess: typeof import('child_process') = require('child_process');

/** Minimal stdout/stderr stream stub matching what the adapter consumes. */
class FakeStream extends EventEmitter {
    setEncoding(): void {
        /* no-op */
    }
}

/** Stand-in for a spawned bridge process driven entirely from the test. */
class FakeChild extends EventEmitter {
    stdout = new FakeStream();
    stderr = new FakeStream();
    /** Every line the adapter writes to the bridge stdin. */
    written: string[] = [];
    exitCode: number | null = null;
    stdin = {
        write: (s: string): boolean => {
            this.written.push(s);
            return true;
        },
    };

    kill(): boolean {
        this.exitCode = 0;
        this.emit('close', 0);
        return true;
    }

    /** Push one JSON-RPC line (response or notification) onto the bridge stdout. */
    emitLine(obj: object): void {
        this.stdout.emit('data', `${JSON.stringify(obj)}\n`);
    }

    /** Most recent request written with the given method, if any. */
    lastRequest(method: string): { id: number; params?: Record<string, unknown> } | undefined {
        for (let i = this.written.length - 1; i >= 0; i--) {
            const m = JSON.parse(this.written[i]);
            if (m.method === method && typeof m.id === 'number') {
                return m;
            }
        }
        return undefined;
    }

    sent(method: string): boolean {
        return this.written.some((w) => JSON.parse(w).method === method);
    }
}

/** Flush the microtask + immediate queues so chained adapter promises settle. */
function flush(): Promise<void> {
    return new Promise((resolve) => setImmediate(resolve));
}

suite('BridgeCanAdapter', () => {
    let spawnCalls: { command: string; args: readonly string[] }[] = [];
    let children: FakeChild[] = [];
    const originalSpawn = childProcess.spawn;

    setup(() => {
        spawnCalls = [];
        children = [];
        (childProcess as { spawn: unknown }).spawn = (command: string, args: readonly string[]) => {
            spawnCalls.push({ command, args });
            const child = new FakeChild();
            children.push(child);
            return child;
        };
    });

    teardown(() => {
        (childProcess as { spawn: unknown }).spawn = originalSpawn;
    });

    function makeChannel(): CanChannel {
        return new CanChannel({
            name: 'PCAN_USBBUS1',
            adapterType: AdapterType.PCAN,
            bitrate: 500_000,
        });
    }

    /** Spawn + handshake + connect, resolving with the adapter and its fake child. */
    async function connectAdapter(): Promise<{ adapter: BridgeCanAdapter; child: FakeChild }> {
        const adapter = new BridgeCanAdapter({ interfaceName: 'pcan' });
        const pending = adapter.connect(makeChannel());
        await flush();
        const child = children[0];
        child.emitLine({
            jsonrpc: '2.0',
            method: 'ready',
            params: { version: '1.4.0', capabilities: ['pcan'] },
        });
        await flush();
        const req = child.lastRequest('connect');
        assert.ok(req, 'adapter should issue a connect request after handshake');
        child.emitLine({ jsonrpc: '2.0', id: req!.id, result: {} });
        await pending;
        return { adapter, child };
    }

    suite('handshake', () => {
        test('rejects on protocol major version mismatch', async () => {
            const adapter = new BridgeCanAdapter({ interfaceName: 'pcan' });
            const pending = adapter.connect(makeChannel());
            await flush();
            children[0].emitLine({
                jsonrpc: '2.0',
                method: 'ready',
                params: { version: '2.0.0', capabilities: ['pcan'] },
            });
            await assert.rejects(pending, /Incompatible candb-bridge version 2\.0\.0/);
            assert.strictEqual(adapter.state, CanBusState.Disconnected);
        });

        test('rejects when the requested interface is not in capabilities', async () => {
            const adapter = new BridgeCanAdapter({ interfaceName: 'pcan' });
            const pending = adapter.connect(makeChannel());
            await flush();
            children[0].emitLine({
                jsonrpc: '2.0',
                method: 'ready',
                params: { version: '1.0.0', capabilities: ['vector', 'socketcan'] },
            });
            await assert.rejects(pending, /no "pcan" backend/);
            assert.strictEqual(adapter.state, CanBusState.Disconnected);
        });

        test('ready after pending registration completes the handshake and connect', async () => {
            const { adapter, child } = await connectAdapter();
            assert.strictEqual(adapter.state, CanBusState.Connected);
            // A compatible handshake acks the bridge with the negotiated version.
            assert.ok(child.sent('ack'), 'adapter should ack the bridge on success');
            assert.deepStrictEqual(spawnCalls[0].args, ['-m', 'candb_bridge']);
        });

        test('ready with no pending handshake registration is a no-op (no throw)', async () => {
            const { adapter, child } = await connectAdapter();
            const errors: Error[] = [];
            adapter.onError((e) => errors.push(e));
            // A second `ready` arrives when pending[-1] was already consumed.
            child.emitLine({
                jsonrpc: '2.0',
                method: 'ready',
                params: { version: '1.4.0', capabilities: ['pcan'] },
            });
            await flush();
            assert.strictEqual(adapter.state, CanBusState.Connected);
            assert.strictEqual(errors.length, 0);
        });
    });

    suite('frame notification', () => {
        test('maps a frame notification to a CanFrame and notifies subscribers', async () => {
            const { adapter, child } = await connectAdapter();
            const frames: CanFrame[] = [];
            adapter.onFrameReceived((f) => frames.push(f));

            child.emitLine({
                jsonrpc: '2.0',
                method: 'frame',
                params: {
                    id: 0x1ab,
                    data: [0xde, 0xad, 0xbe, 0xef],
                    dlc: 4,
                    extended: true,
                    fd: true,
                    brs: true,
                    esi: false,
                    timestamp: 1.5,
                },
            });

            assert.strictEqual(frames.length, 1);
            const f = frames[0];
            assert.strictEqual(f.id, 0x1ab);
            assert.deepStrictEqual(Array.from(f.data), [0xde, 0xad, 0xbe, 0xef]);
            assert.strictEqual(f.dlc, 4);
            assert.strictEqual(f.isExtended, true);
            assert.strictEqual(f.isFd, true);
            assert.strictEqual(f.isBrs, true);
            assert.strictEqual(f.isEsi, false);
            // Bridge timestamps are seconds; the frame stores milliseconds.
            assert.strictEqual(f.timestamp, 1500);
        });

        test('defaults dlc to the payload length when omitted', async () => {
            const { adapter, child } = await connectAdapter();
            const frames: CanFrame[] = [];
            adapter.onFrameReceived((f) => frames.push(f));

            child.emitLine({
                jsonrpc: '2.0',
                method: 'frame',
                params: { id: 0x7ff, data: [1, 2, 3] },
            });

            assert.strictEqual(frames.length, 1);
            assert.strictEqual(frames[0].dlc, 3);
            assert.strictEqual(frames[0].isExtended, false);
        });
    });

    suite('send', () => {
        test('rejects when sending while disconnected', async () => {
            const adapter = new BridgeCanAdapter({ interfaceName: 'pcan' });
            const frame = new CanFrame({
                id: 0x100,
                data: new Uint8Array([1, 2, 3, 4]),
                dlc: 4,
            });
            await assert.rejects(adapter.send(frame), /Cannot send: not connected/);
        });

        test('issues a send request with the mapped frame when connected', async () => {
            const { adapter, child } = await connectAdapter();
            const frame = new CanFrame({
                id: 0x321,
                data: new Uint8Array([0xaa, 0xbb]),
                dlc: 2,
                isExtended: true,
                isFd: true,
                isBrs: true,
            });
            const pending = adapter.send(frame);
            await flush();
            const req = child.lastRequest('send') as
                | { id: number; params: Record<string, unknown> }
                | undefined;
            assert.ok(req, 'adapter should write a send request');
            assert.deepStrictEqual(req!.params, {
                id: 0x321,
                data: [0xaa, 0xbb],
                extended: true,
                fd: true,
                brs: true,
                dlc: 2,
            });
            child.emitLine({ jsonrpc: '2.0', id: req!.id, result: {} });
            await pending;
        });
    });

    suite('lifecycle', () => {
        test('disconnect requests teardown and kills the bridge process', async () => {
            const { adapter, child } = await connectAdapter();
            const pending = adapter.disconnect();
            await flush();
            const req = child.lastRequest('disconnect');
            assert.ok(req, 'disconnect should be requested while the bridge is ready');
            child.emitLine({ jsonrpc: '2.0', id: req!.id, result: {} });
            await pending;
            assert.strictEqual(adapter.state, CanBusState.Disconnected);
            assert.notStrictEqual(child.exitCode, null);
        });

        test('bridge process exit fails in-flight requests and disconnects', async () => {
            const { adapter, child } = await connectAdapter();
            const frame = new CanFrame({ id: 0x1, data: new Uint8Array([0]), dlc: 1 });
            const pending = adapter.send(frame);
            await flush();
            // Process dies before the send is answered.
            child.emit('close', 1);
            await assert.rejects(pending, /Bridge process exited/);
            assert.strictEqual(adapter.state, CanBusState.Disconnected);
        });
    });
});
