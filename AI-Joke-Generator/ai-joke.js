const API_KEY = "AIzaSyCOHJMCx5oOKuQZ8I_jnQCgtx_V0KyRsqQ";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

const categoryEl = document.getElementById("category");
const jokeBtn = document.getElementById("jokeBtn");
const jokeText = document.getElementById("jokeText");

jokeBtn.addEventListener("click", async () => {
  const category = categoryEl.value;

  const prompt = `Tell me a very short, clean ${category} joke in one or two lines.`;

  jokeText.innerText = "Thinking of a joke.";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    const data = await response.json();

    const joke = data.candidates[0].content.parts[0].text;
    jokeText.innerText = joke;

  } catch (error) {
    jokeText.innerText = "Something went wrong.";
    console.error(error);
  }
});
