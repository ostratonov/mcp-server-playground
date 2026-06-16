import * as z from 'zod/v4';
import { McpTool } from '../McpTool.js';
import { ToolResult } from '../types.js';

const solveQuadraticEquation = ({a, b, c}: {a: number, b: number, c: number}): ToolResult => {
    if (a === 0) {
        return {
            content: [{type: 'text', text: "coefficient 'a' must not be zero (not a quadratic)"}],
        };
    }

    const disc = b * b - 4 * a * c;
    let root1, root2;
    if (disc >= 0) {
        root1 = (-b + Math.sqrt(disc)) / (2 * a);
        root2 = (-b - Math.sqrt(disc)) / (2 * a);
    } else {
        const realPart = -b / (2 * a);
        const imagPart = Math.sqrt(-disc) / (2 * a);
        root1 = `${realPart} + ${imagPart}i`;
        root2 = `${realPart} - ${imagPart}i`;
    }
    return {
        content: [{type: 'text', text: JSON.stringify({root1, root2})}],
    };
};

export default new McpTool(
    'solve_quadratic',
    'Solve ax²+bx+c=0, returns real or complex roots',
    z.object({
        a: z.number().describe('Coefficient of x²'),
        b: z.number().describe('Coefficient of x'),
        c: z.number().describe('Constant term'),
    }),
    solveQuadraticEquation,
);
