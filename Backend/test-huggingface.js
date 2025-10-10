require('dotenv').config();
const fetch = require('node-fetch');

async function runTest() {
  console.log("--- Testing Hugging Face API Connection ---");

  const API_TOKEN = process.env.HUGGINGFACE_API_TOKEN;
  const MODEL_URL = "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2";

  if (!API_TOKEN) {
    console.error("❌ FAILED: HUGGINGFACE_API_TOKEN is not found in your .env file.");
    return;
  }
  
  try {
    const prompt = "[INST] Create a 2-day content plan for a local coffee shop on Instagram. Respond with ONLY a valid JSON object with a single key 'plan' which is an array of two strings. [/INST]";
    console.log("Sending prompt to Hugging Face...");

    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ "inputs": prompt }),
    });

    if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`API request failed with status ${response.status}: ${errorBody}`);
    }

    const result = await response.json();
    const generatedText = result[0].generated_text;
    
    console.log("Received raw response from AI.");

    // Extract the JSON part from the response
    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsedJson = JSON.parse(jsonMatch[0]);
      console.log("✅ SUCCESS: Hugging Face responded with valid JSON!");
      console.log("Parsed JSON Output:", parsedJson);
    } else {
      throw new Error("Could not find a valid JSON object in the AI's response.");
    }

  } catch (error) {
    console.error("❌ FAILED: The Hugging Face API test produced an error.");
    console.error("Error Details:", error.message);
  }
}

runTest();