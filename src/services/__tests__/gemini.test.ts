/**
 * Unit tests for Gemini API service
 * Tests successful API responses and error handling scenarios
 * 
 * **Feature: typescript-refactor, Property 4: Error Handling in Services**
 * **Validates: Requirements 5.3**
 */

import { callGemini } from '../gemini';

// Mock the global fetch function
global.fetch = jest.fn();

describe('Gemini API Service', () => {
    beforeEach(() => {
        // Clear all mocks before each test
        jest.clearAllMocks();
    });

    describe('Successful API Responses', () => {
        it('should return AI response text on successful API call', async () => {
            const mockResponse = {
                candidates: [
                    {
                        content: {
                            parts: [
                                {
                                    text: 'This is a test response from Gemini'
                                }
                            ]
                        }
                    }
                ]
            };

            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse,
            });

            const result = await callGemini('Test prompt');

            expect(result).toBe('This is a test response from Gemini');
            expect(global.fetch).toHaveBeenCalledTimes(1);
        });

        it('should include system instruction when provided', async () => {
            const mockResponse = {
                candidates: [
                    {
                        content: {
                            parts: [
                                {
                                    text: 'Response with system instruction'
                                }
                            ]
                        }
                    }
                ]
            };

            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse,
            });

            const result = await callGemini('Test prompt', 'System instruction');

            expect(result).toBe('Response with system instruction');

            // Verify the fetch was called with system instruction in the body
            const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
            const requestBody = JSON.parse(fetchCall[1].body);
            expect(requestBody.systemInstruction).toBeDefined();
            expect(requestBody.systemInstruction.parts[0].text).toBe('System instruction');
        });

        it('should return default message when no response text is generated', async () => {
            const mockResponse = {
                candidates: []
            };

            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse,
            });

            const result = await callGemini('Test prompt');

            expect(result).toBe('No response generated.');
        });

        it('should handle response with missing nested properties', async () => {
            const mockResponse = {
                candidates: [
                    {
                        content: {
                            parts: []
                        }
                    }
                ]
            };

            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse,
            });

            const result = await callGemini('Test prompt');

            expect(result).toBe('No response generated.');
        });
    });

    describe('Error Handling', () => {
        it('should handle HTTP error responses gracefully', async () => {
            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: false,
                status: 500,
            });

            const result = await callGemini('Test prompt');

            expect(result).toBe('Connection to neural core unstable. Please try again.');
        });

        it('should handle network errors gracefully', async () => {
            (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));

            const result = await callGemini('Test prompt');

            expect(result).toBe('Connection to neural core unstable. Please try again.');
        });

        it('should handle API authentication errors', async () => {
            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: false,
                status: 401,
            });

            const result = await callGemini('Test prompt');

            expect(result).toBe('Connection to neural core unstable. Please try again.');
        });

        it('should handle malformed JSON responses', async () => {
            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => {
                    throw new Error('Invalid JSON');
                },
            });

            const result = await callGemini('Test prompt');

            expect(result).toBe('Connection to neural core unstable. Please try again.');
        });

        it('should log errors to console', async () => {
            const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();

            (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Test error'));

            await callGemini('Test prompt');

            expect(consoleErrorSpy).toHaveBeenCalledWith(
                'Gemini API Error:',
                expect.any(Error)
            );

            consoleErrorSpy.mockRestore();
        });
    });

    describe('Request Format', () => {
        it('should send correct request structure', async () => {
            const mockResponse = {
                candidates: [
                    {
                        content: {
                            parts: [{ text: 'Response' }]
                        }
                    }
                ]
            };

            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse,
            });

            await callGemini('Test prompt', 'System instruction');

            const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
            const [url, options] = fetchCall;

            // Verify URL
            expect(url).toContain('generativelanguage.googleapis.com');
            expect(url).toContain('gemini-2.5-flash-preview-09-2025');

            // Verify headers
            expect(options.headers['Content-Type']).toBe('application/json');

            // Verify method
            expect(options.method).toBe('POST');

            // Verify body structure
            const body = JSON.parse(options.body);
            expect(body.contents).toBeDefined();
            expect(body.contents[0].parts[0].text).toBe('Test prompt');
            expect(body.systemInstruction.parts[0].text).toBe('System instruction');
        });

        it('should omit systemInstruction when not provided', async () => {
            const mockResponse = {
                candidates: [
                    {
                        content: {
                            parts: [{ text: 'Response' }]
                        }
                    }
                ]
            };

            (global.fetch as jest.Mock).mockResolvedValueOnce({
                ok: true,
                json: async () => mockResponse,
            });

            await callGemini('Test prompt');

            const fetchCall = (global.fetch as jest.Mock).mock.calls[0];
            const body = JSON.parse(fetchCall[1].body);

            expect(body.systemInstruction).toBeUndefined();
        });
    });
});
