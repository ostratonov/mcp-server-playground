#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/server';
import tools from './tools/index.js';
import { createTransport } from './transports/index.js';

const server: McpServer = new McpServer({name: 'math-server', version: '1.0.0'});

for (const tool of tools) {
    server.registerTool(tool.name, {
        title: tool.name,
        description: tool.description,
        inputSchema: tool.inputSchema,
    }, tool.toolCall);
}

const transport = createTransport();
await server.connect(transport);
