import * as z from 'zod/v4';
import { Tool } from './types.js';

export class McpTool implements Tool {
    public name: string;
    public description: string;
    public inputSchema: z.ZodSchema;
    private readonly tool: (...args: any[]) => any;

    constructor(name: string, description: string, inputSchema: z.ZodSchema, tool: (...args: any[]) => any) {
        this.name = name;
        this.description = description;
        this.inputSchema = inputSchema;
        this.tool = tool;
    }

    getDescription(): string {
        return this.description;
    }

    toolCall = (args: unknown): any => {
        const result = this.inputSchema.safeParse(args);
        if (!result.success) throw result.error;
        return this.tool(result.data);
    }
}
