/**
 * Gemini API Service
 * Handles all interactions with Google's Gemini AI API
 */

/**
 * API Configuration
 * Note: In Next.js, environment variables must be prefixed with NEXT_PUBLIC_ to be accessible in client-side code
 * For server-side only, use process.env.VARIABLE_NAME
 */
const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const API_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent";

/**
 * Type definitions for Gemini API
 */
export interface GeminiRequest {
    contents: Array<{
        parts: Array<{
            text: string;
        }>;
    }>;
    systemInstruction?: {
        parts: Array<{
            text: string;
        }>;
    };
}

export interface GeminiResponse {
    candidates?: Array<{
        content?: {
            parts?: Array<{
                text?: string;
            }>;
        };
    }>;
}

/**
 * Calls the Gemini API with the provided prompt and optional system instruction
 * 
 * @param prompt - The user's prompt/query to send to Gemini
 * @param systemInstruction - Optional system instruction to guide the AI's behavior
 * @returns The AI's response text, or an error message if the call fails
 */
export async function callGemini(
    prompt: string,
    systemInstruction: string = ""
): Promise<string> {
    try {
        const requestBody: GeminiRequest = {
            contents: [{ parts: [{ text: prompt }] }],
            systemInstruction: systemInstruction
                ? { parts: [{ text: systemInstruction }] }
                : undefined,
        };

        const response = await fetch(`${API_ENDPOINT}?key=${API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            throw new Error(`API call failed: ${response.status}`);
        }

        const data: GeminiResponse = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "Connection to neural core unstable. Please try again.";
    }
}
