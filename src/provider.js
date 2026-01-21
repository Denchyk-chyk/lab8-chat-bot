const axios = require("axios");

exports.askAI = async (prompt) => {
  const apiKey = process.env.OPENAI_API_KEY;
  const url = "https://api.openai.com/v1/chat/completions";

  console.log("--- Запит до OpenAI (gpt-4o-mini) ---");

  try {
    const response = await axios.post(
      url,
      {
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "Твоя відповідь має бути дуже короткою — не більше 100 символів.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.7,
        max_tokens: 50, // Жорстке обмеження на вихідні токени (приблизно 100-150 символів)
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
      },
    );

    let reply = response.data.choices[0].message.content;

    // Додаткова перевірка на рівні коду
    if (reply.length > 100) {
      reply = reply.substring(0, 97) + "...";
    }

    console.log("OpenAI успішно відповів");
    return reply;
  } catch (error) {
    console.error("Помилка OpenAI API:");
    const errMsg = error.response?.data?.error?.message || error.message;
    console.error(error.response?.data || error.message);
    throw new Error(`OpenAI Error: ${errMsg}`);
  }
};
