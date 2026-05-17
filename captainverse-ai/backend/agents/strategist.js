const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function strategistAgent(matchData) {
  try {
    const prompt = `
You are an IPL tactical captain like MS Dhoni.

Analyze this IPL match situation:

${JSON.stringify(matchData)}

Give:
1. Best bowling decision
2. Tactical reasoning
3. Suggested field setup
4. Why this strategy works
5. Confidence score
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.log("Gemini Error:", error);
    return "Error generating strategy";
  }
}

module.exports = strategistAgent;