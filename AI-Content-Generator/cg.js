const userInput = document.getElementById('userInput');
const response = document.getElementById('response');
const askBtn = document.getElementById('askBtn');
const summarizeBtn = document.getElementById('summarizeBtn');
const ideaBtn = document.getElementById('ideaBtn');

async function getAIResponse(prompt, type) {
    const API_KEY = "AIzaSyCOHJMCx5oOKuQZ8I_jnQCgtx_V0KyRsqQ";

    let finalPrompt = "";
    if(type === "askBtn"){
        finalPrompt = prompt;
    }else if(type === "summarizeBtn"){
        finalPrompt =  prompt;
    }else if(type === "ideaBtn"){
        finalPrompt = prompt;
    }
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body:JSON.stringify({
            contents:[
                {
                    parts: [
                        {text: finalPrompt}
                    ]
                }
            ]
        })

    }
);
const data = await response.json();
return data.candidates[0].content.parts[0].text;

}


askBtn.addEventListener('click', async () => {
    const input = userInput.value.trim();
    if (!input) return alert('Please type something!');
    response.textContent = 'Loading...';
    const answer = await getAIResponse(input, 'ask');
    response.textContent = answer;
});

summarizeBtn.addEventListener('click', async () => {
    const input = userInput.value.trim();
    if (!input) return alert('Please type something!');
    response.textContent = 'Loading...';
    const answer = await getAIResponse(input, 'summarize');
    response.textContent = answer;
});

ideaBtn.addEventListener('click', async () => {
    const input = userInput.value.trim();
    if (!input) return alert('Please type something!');
    response.textContent = 'Loading...';
    const answer = await getAIResponse(input, 'idea');
    response.textContent = answer;
});
