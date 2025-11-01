const axios = require("axios");

const translateText = async (text, lang = "Arabic") => {
  if (!text) return "";

  const prompt = `Translate the following sentence to ${lang}:\n"${text}"`;

  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "mistral", // or 'llama3', 'gemma', etc.
      prompt,
      stream: false,
    });
    console.log(response.data.response.trim());
    return response.data.response.trim();
  } catch (error) {
    console.error("Ollama translation error:", error.message);
    return "";
  }
};

module.exports = { translateText };
