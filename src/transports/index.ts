import {createStdioTransport} from './stdio.js';

export function createTransport() {
    const args = process.argv.slice(2);

    const transportIdx = args.indexOf('--transport');
    const type = transportIdx !== -1 ? args[transportIdx + 1] : 'stdio';

    switch (type) {
        case 'stdio':
            return createStdioTransport();
        default:
            throw new Error(`Unknown transport: "${type}". Use 'stdio' or 'http'.`);
    }
}
