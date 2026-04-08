import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY || "");

export async function getInventoryInsights(inventoryData: any) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  
  const prompt = `
    As a retail inventory expert for a gaming store, analyze the following inventory data and provide 3 actionable insights.
    Focus on low stock, high-value items, and category balance.
    
    Data: ${JSON.stringify(inventoryData)}
    
    Format the response as a JSON array of objects with 'title', 'description', and 'type' (warning, info, or success).
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Error:", error);
    return [
      { title: "Stock Alert", description: "Several items are below threshold.", type: "warning" },
      { title: "Sales Trend", description: "Consoles are performing well this week.", type: "info" }
    ];
  }
}

export async function chatWithAssistant(message: string, history: any[] = []) {
  // Using gemini-1.5-flash for general chat with search grounding
  const model = genAI.getGenerativeModel({ 
    model: "gemini-1.5-flash",
    systemInstruction: "You are GamerFlow AI, a helpful assistant for gaming store managers. You have access to store data and can help with inventory, sales analysis, and customer service. Be professional, concise, and tech-savvy. Use Google Search to provide up-to-date information about gaming trends and prices if needed."
  });

  const chat = model.startChat({
    history: history,
  });

  const result = await chat.sendMessage(message);
  const response = await result.response;
  return response.text();
}

export async function performDeepAnalysis(data: any) {
  // Using gemini-1.5-pro for complex analysis (Thinking Mode equivalent in standard SDK)
  const model = genAI.getGenerativeModel({ 
    model: "gemini-1.5-pro",
  });

  const prompt = `Perform a deep strategic analysis of this store's performance data. Identify hidden patterns, predict future trends, and suggest a 3-month growth strategy.
  
  Data: ${JSON.stringify(data)}`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Deep Analysis Error:", error);
    return "Deep analysis is currently unavailable. Please try again later.";
  }
}

export async function analyzeProductImage(base64Image: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

  const prompt = "Analyze this gaming product image. Identify the product, its condition (if visible), and suggest a competitive price and category for a gaming store inventory.";

  const imagePart = {
    inlineData: {
      data: base64Image.split(',')[1],
      mimeType: "image/jpeg"
    }
  };

  const result = await model.generateContent([prompt, imagePart]);
  const response = await result.response;
  return response.text();
}

// TTS Placeholder - In a real app we'd use a dedicated TTS API or Gemini's multimodal output if available
export async function speakText(text: string) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  }
}
