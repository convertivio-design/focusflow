
import { GoogleGenAI, Type } from "@google/genai";
import type { SuggestedAction } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const tasksSchema = {
  type: Type.OBJECT,
  properties: {
    tasks: {
      type: Type.ARRAY,
      description: "A list of 5 concise, actionable focus tasks.",
      items: { type: Type.STRING }
    }
  }
};

const actionsSchema = {
    type: Type.OBJECT,
    properties: {
        suggestions: {
            type: Type.ARRAY,
            description: "List of 3-4 suggested next actions.",
            items: {
                type: Type.OBJECT,
                properties: {
                    action: {
                        type: Type.STRING,
                        description: "A short, actionable command. e.g., 'Draft an email'."
                    },
                    icon: {
                        type: Type.STRING,
                        description: "A descriptive keyword for an icon. e.g., 'email', 'document', 'calendar', 'search'."
                    },
                    type: {
                        type: Type.STRING,
                        description: "Action type. Must be one of: 'new_doc', 'email', 'event', 'search', 'presentation'."
                    }
                },
                required: ['action', 'icon', 'type']
            }
        }
    },
    required: ['suggestions']
};

const generativeResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A concise, descriptive title for the generated content."
    },
    content: {
      type: Type.STRING,
      description: "The main body of the generated content."
    }
  },
  required: ['title', 'content']
};


export const getTodaysFocusTasks = async (): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "You are a productivity assistant. Generate 5 concise, actionable focus tasks for a product manager for today. The tasks should be diverse and ready for a to-do list.",
      config: {
        responseMimeType: "application/json",
        responseSchema: tasksSchema,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result.tasks || [];
  } catch (error) {
    console.error("Error fetching tasks from Gemini:", error);
    throw new Error("Failed to generate focus tasks from the AI service.");
  }
};


export const getSuggestedActions = async (taskText: string): Promise<SuggestedAction[]> => {
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are a context-aware action suggestion assistant. Given the following task, provide 3-4 relevant next actions a user might take. The actions should be short and start with a verb. Choose action types from this list: 'new_doc', 'email', 'event', 'search', 'presentation'. For example, if the task is 'Draft the project proposal', a good action is { action: 'Start a new Doc', icon: 'document', type: 'new_doc' }. Task: "${taskText}"`,
        config: {
            responseMimeType: "application/json",
            responseSchema: actionsSchema
        }
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result.suggestions || [];
  } catch (error) {
      console.error("Error fetching suggested actions from Gemini:", error);
      // Provide fallback actions
      return [
        { action: 'Start a new Doc', icon: 'document', type: 'new_doc' },
        { action: 'Search for details', icon: 'search', type: 'search' },
        { action: 'Schedule a meeting', icon: 'calendar', type: 'event' }
      ];
  }
};

export const getGenerativeResponseAsJson = async (prompt: string): Promise<{title: string, content: string}> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Generate content based on the following prompt. Provide a suitable title and the main content body. Prompt: "${prompt}"`,
             config: {
                responseMimeType: "application/json",
                responseSchema: generativeResponseSchema,
            },
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error fetching generative response from Gemini:", error);
        throw new Error("Failed to get a structured response from the AI service.");
    }
};