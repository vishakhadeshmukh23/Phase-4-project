const API_KEY = "AIzaSyCLD7LU0XlYrs6kNxy0SdvILdKljNOVcWI";

const affirmationText = document.getElementById("affirmation");
const button = document.getElementById("newAffirmationBtn");

const fetchAffirmation = async () => {
  affirmationText.innerText = "✨ Loading positivity...";

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "Give me a one-sentence positive affirmation" }] }]
        })
      }
    );

    const data = await response.json();
    affirmationText.innerText = "✨ " + data.candidates[0].content.parts[0].text;

  } catch (error) {
    affirmationText.innerText = "Something went wrong. Try again 🌸";
  }
};

document.addEventListener("DOMContentLoaded", fetchAffirmation);
button.addEventListener("click", fetchAffirmation);
