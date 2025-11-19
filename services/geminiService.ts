import { GoogleGenAI, Type } from "@google/genai";
import { ChatMessage, SpecialItem } from "../types";

// Initialize Gemini Client
// NOTE: In a real production app, backend proxying is recommended for key security.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDailySpecials = async (): Promise<SpecialItem[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Create 3 exclusive, high-end smokehouse daily special dishes. They should sound rustic yet refined, fitting a 'premium Agadir aesthetic' (Moroccan spices mixed with Texas BBQ). Include a price and a drink pairing.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              dishName: { type: Type.STRING },
              description: { type: Type.STRING },
              price: { type: Type.NUMBER },
              pairingSuggestion: { type: Type.STRING }
            },
            required: ["dishName", "description", "price", "pairingSuggestion"]
          }
        }
      }
    });

    const jsonText = response.text || "[]";
    return JSON.parse(jsonText) as SpecialItem[];
  } catch (error) {
    console.error("Failed to generate specials:", error);
    return [
      {
        dishName: "Ras el Hanout Brisket",
        description: "Slow-smoked 18-hour wagyu brisket rubbed with North African spices.",
        price: 45,
        pairingSuggestion: "Smoked Old Fashioned"
      }
    ]; // Fallback
  }
};

export const chatWithPitmaster = async (history: ChatMessage[], userMessage: string): Promise<string> => {
  try {
    // Transform internal history to Gemini format if needed, but for single turn or simple context, we can just concatenate or use chat session.
    // Here we use a fresh chat for simplicity or keep context in memory if we wanted full session. 
    // For this implementation, we will use generateContent with a system prompt + history context stringified to simulate state, 
    // or better, use the chat API properly.

    const chat = ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: "You are 'The Pitmaster' at Agadir Smoke & Ember. You are a world-class chef specializing in high-end smoked meats with a Moroccan twist. You are sophisticated, warm, and brief. You help guests choose meals, explain smoking techniques, and suggest whiskey pairings. Never break character.",
      }
    });

    // Replay history to set context (simplified for this demo, normally would persist session)
    // We will just send the user message directly assuming a stateless 'ask a question' vibe for simplicity in this demo,
    // OR we can reconstruct the history. Let's reconstruct simple history.
    
    const historyForModel = history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }],
    }));

    // Add the new user message to the history array for the API call? 
    // The Chat API manages history if we keep the instance alive. 
    // Since React components re-render, keeping the Chat instance alive requires a Ref or Context.
    // We'll do a single-turn generation with history context for robustness/statelessness 
    // OR just use generateContent with the conversation so far.
    
    // Let's stick to a simple generateContent with full context for stateless service functions
    const prompt = `
      Context: The user is chatting with the AI Pitmaster.
      History: ${history.map(h => `${h.role}: ${h.text}`).join('\n')}
      User: ${userMessage}
      
      Pitmaster Response:
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are 'The Pitmaster' at Agadir Smoke & Ember. A refined expert on smoked meats and whiskey.",
      }
    });

    return response.text || "The embers are quiet... I cannot respond right now.";
  } catch (error) {
    console.error("Pitmaster chat error:", error);
    return "Forgive me, the smoke is too thick. I cannot answer at the moment.";
  }
};