import * as z from 'zod/v4';

export interface Tool {
    name: string;
    description: string;
    inputSchema: z.ZodSchema;

    getDescription(): string;
        toolCall(...args: any[]): any;
}

export interface ContentBlock {
    type: 'text' | 'image' | 'resource';
    text: string;
}

export interface ToolResult {
    content: ContentBlock[];
    isError?: boolean;
}
