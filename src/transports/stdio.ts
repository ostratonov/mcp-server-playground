import { StdioServerTransport } from '@modelcontextprotocol/server';

export function createStdioTransport() {
    return new StdioServerTransport();
}
