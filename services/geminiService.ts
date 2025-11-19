import { GoogleGenAI, Type, SchemaType } from "@google/genai";
import { UserAnswer, AnalysisResult, VibeCheckEntry } from "../types";

// NOTE: In a real production app, you should NEVER expose API keys in the frontend.
// This is for demonstration purposes as per the instruction environment.
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateAnalysis = async (
  answers: UserAnswer[],
  vibeHistory: VibeCheckEntry[]
): Promise<AnalysisResult> => {
  
  const formattedAnswers = answers.map(a => 
    `[${a.category}] Q: "${a.questionText}" -> User Answer: "${a.answer}"`
  ).join('\n');

  const formattedVibe = vibeHistory.map(v => 
    `Slide ${v.questionIndex + 1}: Mood ${v.mood}/5`
  ).join(', ');

  const prompt = `
    You are a supportive friend/therapist (brand: InnerBloom). Analyze these inner child healing session answers.
    The user wants a gender-neutral, general vibe.
    
    User Answers:
    ${formattedAnswers}

    User Vibe Check Journey:
    ${formattedVibe}

    Output MUST be valid JSON with this structure:
    {
      "summary": "A warm, low-punctuation, empathetic summary of their state. Use 'aku/kamu' or friendly Indo/Eng slang.",
      "stats": [
        {"name": "Sadness", "value": 0-100, "fill": "#A0C4FF"},  // Blue
        {"name": "Anxiety", "value": 0-100, "fill": "#FFDAC1"},  // Peach/Orange
        {"name": "Self-Love", "value": 0-100, "fill": "#B5EAD7"}, // Mint Green
        {"name": "Awareness", "value": 0-100, "fill": "#9BF6FF"}, // Cyan
        {"name": "Healing", "value": 0-100, "fill": "#FDFFB6"}   // Lemon Yellow
      ],
      "lifePath": {
         "visualDesc": "A creative description of a path/landscape representing their inner child's state (e.g., 'A misty forest with a small light' or 'A calm mountain top').",
         "interpretation": "What this landscape means for them emotionally."
      },
      "healingRoadmap": ["Step 1 actionable", "Step 2 actionable", "Step 3 actionable"],
      "deepDive": "Deeper psychological insight about their patterns.",
      "realityCheck": "A gentle, supportive reality check if they seem in denial or hard on themselves.",
      "vibeCheckSummary": "Comment on their mood fluctuation during the quiz.",
      "childhoodActivity": "One specific nostalgic activity they should try (e.g. buy bubbles, climb a tree, lego)."
    }
    
    Tone rules:
    - Gen Z friendly (mix English/Indo slang is okay if context fits, but keep it universal).
    - Lowercase aesthetic mostly.
    - Empathic but real.
    - Gender neutral language (avoid overly gendered terms).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            stats: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  value: { type: Type.INTEGER },
                  fill: { type: Type.STRING }
                }
              }
            },
            lifePath: {
              type: Type.OBJECT,
              properties: {
                visualDesc: { type: Type.STRING },
                interpretation: { type: Type.STRING }
              }
            },
            healingRoadmap: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            deepDive: { type: Type.STRING },
            realityCheck: { type: Type.STRING },
            vibeCheckSummary: { type: Type.STRING },
            childhoodActivity: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback mock data in case of API failure/quota limits
    return {
      summary: "bestie, the connection is a bit shaky but i feel u. you're doing great, keep breathing.",
      stats: [
        {name: "Sadness", value: 50, fill: "#A0C4FF"},
        {name: "Anxiety", value: 40, fill: "#FFDAC1"},
        {name: "Self-Love", value: 60, fill: "#B5EAD7"},
        {name: "Awareness", value: 70, fill: "#9BF6FF"},
        {name: "Healing", value: 30, fill: "#FDFFB6"}
      ],
      lifePath: {
        visualDesc: "A quiet garden waiting to bloom.",
        interpretation: "You are ready to grow, just need some water."
      },
      healingRoadmap: ["Drink water", "Hug a plushie", "Write a letter"],
      deepDive: "We all have shadows, yours are just asking for a hug.",
      realityCheck: "It's okay to not be okay.",
      vibeCheckSummary: "Rollercoaster emotions.",
      childhoodActivity: "Beli es krim paddle pop."
    };
  }
};