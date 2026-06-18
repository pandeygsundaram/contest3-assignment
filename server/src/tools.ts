// put your tools here


import path from 'path';
import fs from 'node:fs'

// export const writeFileTool: GeminiTool = {
//   name: 'write_file',
//   description: 'Write content to a file in the project. Creates the file if it does not exist.',
//   parameters: {
//     type: 'object',
//     properties: {
//       path: {
//         type: 'string',
//         description: 'The file path relative to /app directory',
//       },
//       content: {
//         type: 'string',
//         description: 'The content to write to the file',
//       },
//     },
//     required: ['path', 'content'],
//   },
//   execute: async (args: { path: string; content: string }, projectId: string, projectPath: string) => {
//     try {
//       const fullPath = path.join(projectPath, args.path);
//       const dir = path.dirname(fullPath);
//       await fs.mkdir(dir, { recursive: true });
//       await fs.writeFile(fullPath, args.content, 'utf-8');

//       const lines = args.content.split('\n').length;
//       return `✅ Successfully wrote ${lines} lines to ${args.path}`;
//     } catch (error: any) {
//       return `Error writing file: ${error.message}`;
//     }
//   },
// };