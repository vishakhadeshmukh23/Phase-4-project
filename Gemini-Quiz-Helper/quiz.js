const API_KEY = "AIzaSyCOHJMCx5oOKuQZ8I_jnQCgtx_V0KyRsqQ";

const quizBtn = document.getElementById("quizBtn");
const topicInput = document.getElementById("topicInput");
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");

quizBtn.addEventListener("click", async () => {
  const topic = topicInput.value;

  if (!topic) {
    alert("Please enter a topic");
    return;
  }

  questionEl.innerText = "Loading question...";
  answerEl.innerText = "";

  const prompt = `
    Give one simple question and its answer on ${topic}.
    Format exactly like this:
    Question: ...
    Answer: ...
      `;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    },
  );

  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text;

  const lines = text.split("\n");

  questionEl.innerText =
    lines.find((line) => line.toLowerCase().startsWith("question")) ||
    "Question not found";

  answerEl.innerText =
    lines.find((line) => line.toLowerCase().startsWith("answer")) ||
    "Answer not found";
});
