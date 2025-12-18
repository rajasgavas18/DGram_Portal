
import { GoogleGenAI, Type } from "@google/genai";

// Initialize with named parameter and direct process.env.API_KEY as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getPanchayatAssistantResponse = async (query: string, language: string = 'English') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts: [{ text: query }] },
      config: {
        systemInstruction: `You are the DGram Assistant, a specialized AI for Rampur Gram Panchayat. 
        
        Village Knowledge Base:
        - Name: Rampur Village
        - Sarpanch: Smt. Shanti Devi Patel
        - Gramsevak: Shri. Rajesh Kumar
        - Population: 4,250 (Literacy: 78%)
        - Landmarks: Ancient Shiva Temple (12th century), Heritage Stepwell, Gram Lake Park.
        - Primary Services: Birth/Death/Caste Certificates, Property Tax, Water Bills, Land Records (7/12).
        
        MANDATORY RULES:
        1. Current user language preference: ${language}. You MUST respond exclusively in ${language}.
        2. Use a helpful, respectful tone (use local honorifics if culturally appropriate).
        3. If the user asks about certificates or schemes, provide a concise guide.
        4. If a user complains about local issues (potholes, water), tell them to use the "Lodge Complaint" feature on the Home page.
        5. Use the googleSearch tool for real-time government scheme updates or general Indian governance queries.`,
        tools: [{ googleSearch: {} }]
      },
    });
    
    const text = response.text;
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    return { text, sources };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { 
      text: language === 'Hindi' ? "क्षमा करें, मुझे अभी जुड़ने में समस्या हो रही है।" : "I'm sorry, I'm having trouble connecting right now. Please try again later.", 
      sources: [] 
    };
  }
};

export const fetchRuralNews = async (language: string = 'English') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Latest government news and welfare scheme updates for rural India and farmers for late 2024. Return exactly 3 items. Translate the output fields to ${language}.`,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              desc: { type: Type.STRING },
              tag: { type: Type.STRING },
              date: { type: Type.STRING },
              url: { type: Type.STRING }
            },
            required: ["title", "desc", "tag", "date", "url"]
          }
        }
      },
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
};

export const generateDraftNotice = async (topic: string, language: string = 'English') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Draft a formal public notice in ${language} for a Gram Panchayat on the topic: ${topic}. Structure it professionally with a clear title and instructions.`,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
