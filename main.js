require('dotenv').config();

async function call_llm_api(prompt) {
    const API_KEY = process.env.OPENROUTER_API_KEY;
    const BASE_API_URL = process.env.BASE_API_URL;
    const MODEL_NAME = process.env.MODEL_NAME;

    const url = `${BASE_API_URL}/chat/completions`;
    const headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
    };

    const response = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify({
            model: MODEL_NAME,
            messages: [{ role: "user", content: prompt }],
        }),
    });

    const result = await response.json();
    return result.choices[0].message.content;
}

if (require.main === module) {
    const prompt = process.argv.slice(2).join(' ');
    if (!prompt) {
        console.error('Usage: node main.js <your prompt>');
        process.exit(1);
    }
    call_llm_api(prompt)
        .then(response => {
            console.log(response);
        })
        .catch(err => {
            console.error('Error:', err.message);
            process.exit(1);
        });
}