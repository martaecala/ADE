import { GoogleGenAI, Type } from "@google/genai";
import { PestelCategory } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const suggestionSchema = {
    type: Type.OBJECT,
    properties: {
        suggestions: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING,
                description: 'Una sugerencia concisa de factor PESTEL.'
            }
        }
    },
    required: ['suggestions']
};

export const generatePestelSuggestions = async (
    projectDescription: string,
    category: PestelCategory
): Promise<string[]> => {
    if (!projectDescription.trim()) {
        throw new Error("La descripción del proyecto no puede estar vacía.");
    }
    
    const prompt = `
    Basándote en el siguiente proyecto, genera de 3 a 5 factores clave para la categoría '${category}' de un análisis PESTEL. Los factores deben ser concisos, relevantes y perspicaces.

    Descripción del Proyecto: "${projectDescription}"

    Devuelve la respuesta como un objeto JSON siguiendo el esquema proporcionado.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: suggestionSchema,
                temperature: 0.7,
            },
        });

        const jsonString = response.text.trim();
        const parsedJson = JSON.parse(jsonString);

        if (parsedJson.suggestions && Array.isArray(parsedJson.suggestions)) {
            return parsedJson.suggestions;
        } else {
            console.warn("Received unexpected JSON structure from Gemini:", parsedJson);
            return [];
        }
    } catch (error) {
        console.error("Error generating PESTEL suggestions:", error);
        throw new Error("No se pudieron obtener sugerencias de la IA. Por favor, comprueba tu clave de API e inténtalo de nuevo.");
    }
};