import { GoogleGenAI, Type } from "@google/genai";
import { Message } from "./types.js";
import { listProjectFiles, writeProjectFile } from "./projectFiles.js";
import path from "path";


const apiKey = process.env.GEMINI_API_KEY;
const modelName = process.env.GEMINI_MODEL ?? "gemini-2.0-flash";

export async function generateWithGemini(prompt: string, messageHistory: Message[]) {
  console.log("req came here")

  if (!apiKey) {
    console.log("Lode laa gae")
    return "Mock mode: GEMINI_API_KEY is not configured, so no files were changed.";
  }

  console.log("req came here 1")

  const ai = new GoogleGenAI({ apiKey });

  messageHistory.push({
    content: prompt,
    role: 'user',
    createdAt: `${Date.now()}`
  })

  console.log(messageHistory)

  const contents: any[] = [
    {
      role: "user",
      parts: [{ text: prompt }]
    }
  ];

  while (true) {
    const result = await ai.models.generateContent({
      model: modelName,
      contents,
      config: {
        tools: [
          {
            functionDeclarations: [getProjectDetails, writeFileTool, getProjectFiles]
          }
        ]
      }
    });

    const functionCalls = result.functionCalls ?? [];

    // Model wants to use a tool
    if (functionCalls.length > 0) {
      for (const call of functionCalls) {
        console.log("Tool call:", call);

        let toolResult: any;

        switch (call.name) {
          case "get_project_details":
            toolResult = await listProjectFiles()
            console.log(toolResult)
            break

          case "getProjectFiles": {
            const projectPath = (call.args as { projectPath?: string })?.projectPath;
            const allFiles = await listProjectFiles();
            toolResult = projectPath
              ? allFiles.filter(f => f.path.startsWith(projectPath))
              : allFiles;
            break;
          }



          case "writeFileTool": {
            if (!call.args) {
              throw new Error("Missing arguments");
            }

            const args = call.args as {
              projectPath: string;
              filePath: string;
              fileContent: string;
            };

            const { projectPath, filePath, fileContent } = args;
            await writeProjectFile(
              projectPath,
              filePath,
              fileContent
            );

            toolResult = {
              success: true,
              file: path.join(projectPath, filePath),
            };

            break;
          }


          default:
            throw new Error(`Unknown tool: ${call.name}`);
        }

        // Add model function call to history
        const candidate = result.candidates?.[0];

        if (candidate?.content) {
          contents.push(candidate.content);
        }
        messageHistory.push({
          role: "assistant",
          content: `Using tool: ${call.name}`,
          createdAt: `${new Date().toISOString()}`
        });

        // Add tool result to history
        contents.push({
          role: "user",
          parts: [
            {
              functionResponse: {
                name: call.name,
                response: {
                  result: toolResult
                }
              }
            }
          ]
        });

        messageHistory.push({
          role: 'user',
          content: typeof toolResult === 'string' ? toolResult : JSON.stringify(toolResult),
          createdAt: `${new Date().toISOString()}`
        })

      }
      // Ask Gemini again with updated history
      continue;
    }

    // No more tool calls => final answer

    const finalText = result.text ?? "";
    messageHistory.push({
      content: finalText,
      role: 'assistant',
      createdAt: `${new Date().toISOString()}`
    });
    return finalText;
  }

}





// Define the function declaration for the model
const getProjectDetails = {
  name: 'get_project_details',
  description: 'Returns the project along with the contents etc',
  parameters: {
    type: Type.OBJECT,
    properties: {}
  }
};





// Define the function declaration for the model
const getProjectFiles = {
  name: 'getProjectFiles',
  description: 'Schedules a meeting with specified attendees at a given time and date.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      projectPath: {
        type: Type.STRING,
        description: 'folder path you want to read',
      }
    }
  }
};





const writeFileTool = {
  name: 'writeFileTool',
  description: 'Update a file contents',
  parameters: {
    type: Type.OBJECT,
    properties: {
      projectPath: {
        type: Type.STRING,
        description: 'Project folder path',
      },
      filePath: {
        type: Type.STRING,
        description: 'Relative path of the file to update',
      },
      fileContent: {
        type: Type.STRING,
        description: 'Content to write to the file',
      },
    },
    required: ['projectPath', 'filePath', 'fileContent'],
  },
};