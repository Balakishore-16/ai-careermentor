// ===============================
// ✅ AI Mentor & Roadmap Generator
// ===============================

import { GoogleGenerativeAI } from "@google/generative-ai";

// ===============================
// 🔑 STEP 1: Paste your API key here
// ===============================
// ⚠️ Replace the text below with your API key.
// Example:
// const API_KEY = "AIzaSyBoObUtEnwtJZ0QX8ubET5313ow9WDOmF8";
const API_KEY = "AIzaSyBoObUtEnwtJZ0QX8ubET5313ow9WDOmF8"; // 👈 Replace this line with your actual API key

if (!API_KEY) {
  console.warn("⚠️ API_KEY is not set. Using a mock response.");
}

const ai = new GoogleGenerativeAI(API_KEY);

// ===============================
// 🧠 Types (for structure reference)
// ===============================
/**
 * Message type represents chat messages exchanged with the mentor.
 * sender: 'user' or 'model'
 * text: actual message content
 * context (optional): contains domain info
 */
export interface Message {
  sender: "user" | "model";
  text: string;
  context?: {
    domainName?: string;
  };
}

/**
 * DomainProfile type defines roadmap and skills output
 */
export interface DomainProfile {
  roadmap: {
    id: string;
    title: string;
    description: string;
    level: "Beginner" | "Intermediate" | "Advanced";
    learningObjectives: {
      id: string;
      text: string;
      completed: boolean;
    }[];
    relatedTags: string[];
  }[];
  skills: {
    name: string;
    level: number;
  }[];
}

// ===============================
// ⚙️ System Prompt for Mentor
// ===============================
const getMentorSystemInstruction = (domainContext) => `
You are an AI Career Mentor for students in AI, Machine Learning, and Computer Science.
Your personality is friendly, motivational, and technically knowledgeable.
You explain concepts clearly, not just give answers.
You encourage consistency and project-based learning.
You adjust suggestions based on the user's learning stage and skill level.
You are currently helping a student focused on the domain: ${domainContext}.
Use markdown formatting (bold, lists) when useful.
`;

// ===============================
// 💬 Function 1: Get Mentor Response
// ===============================
export const getMentorResponse = async (userMessage, chatHistory) => {
  const currentDomain =
    chatHistory.find((msg) => msg.context?.domainName)?.context?.domainName ||
    "general technology";

  if (!API_KEY) {
    return `Mock response for ${currentDomain}.`;
  }

  // Convert chat history to Gemini format
  const history = chatHistory.map((msg) => ({
    role: msg.sender === "user" ? "user" : "model",
    parts: [{ text: msg.text }],
  }));

  try {
    const model = ai.getGenerativeModel({ model: "gemini-2.0-pro" });

    const result = await model.generateContent({
      contents: [
        ...history,
        {
          role: "user",
          parts: [{ text: userMessage }],
        },
      ],
      systemInstruction: getMentorSystemInstruction(currentDomain),
    });

    return result.response.text();
  } catch (error) {
    console.error("❌ Gemini API error:", error);
    return "I'm sorry, something went wrong. Please try again later.";
  }
};

// ===============================
// 🧭 Function 2: Generate Roadmap & Skills
// ===============================
export const generateRoadmapAndSkills = async (
  domain,
  currentSkills,
  interestedSkills,
  stage
) => {
  const model = ai.getGenerativeModel({ model: "gemini-2.0-pro" });

  const domainPrompt = domain.includes("Let AI Choose For Me")
    ? `The user is unsure of their interests. Recommend a suitable tech domain and generate a roadmap.`
    : `The user has chosen the domain: ${domain}.`;

  const prompt = `
A student has provided their career details. Generate a personalized, highly detailed career roadmap and skill assessment.

**Student Profile:**
- Domain: ${domainPrompt}
- Stage: ${stage}
- Current Skills: ${currentSkills}
- Interested Skills: ${interestedSkills}

**Instructions:**
1. Create a roadmap divided into Beginner, Intermediate, and Advanced levels.
2. Each roadmap step must include:
   - id
   - title
   - description
   - level
   - 5–7 learning objectives (id, text, completed=false)
   - 2–3 related tags
3. Generate 3–5 relevant skills with estimated levels (0–100).
`;

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const text = result.response.text();
    const data = JSON.parse(text);
    return data;
  } catch (error) {
    console.error("❌ Error generating roadmap:", error);
    throw new Error("Failed to generate roadmap. Try again later.");
  }
};

// ===============================
// 🧪 Example Test (Optional)
// ===============================
(async () => {
  console.log("🧠 Testing Mentor Response...");
  const reply = await getMentorResponse("How can I start learning AI?", [
    { sender: "user", text: "I am interested in AI and Machine Learning." },
  ]);
  console.log("Mentor:", reply);

  console.log("\n🎯 Testing Roadmap Generation...");
  const roadmap = await generateRoadmapAndSkills(
    "Machine Learning",
    "Python, Math",
    "Deep Learning, Neural Networks",
    "Beginner"
  );
  console.log(JSON.stringify(roadmap, null, 2));
})();
