import config from './config.json' with {"type":"json"};
async function oaiGenerate(model, prompt, context, temperature) { // OpenAI-like requests
    try {
    const currContext = []
    currContext.push(...context);currContext.push({role:'user',content:prompt})

    const response = await fetch('https://api.example.com/v1/chat/completions', { // OpenAI-like API; example provided - change URL to yours
        method: 'POST', // posting
        headers: { 'Content-Type': 'application/json', "Authorization": 'Bearer '+config.apitoken },// and change API token in config if needed
        body: JSON.stringify({ model: model, temperature: temperature, messages: currContext })
        }).catch(console.error);

    const data = await response.json();
    const res = data.choices[0].message.content

    context.push({role:'user',content:prompt})
    context.push({role:'assistant',content:res})
    return res
    } catch (err) {console.error(err)}
}
/*async function exampleGenerate(prompt, context) { // Example usage of other (non-OpenAI) backend
    try {
    const currContext = [] // Temporary context
    currContext.push(...context);currContext.push({role:'user',content:prompt}) // Current message

    const response = await fetch('https://example.com/chat', { // Not OpenAI-like
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ messages: currContext })
        }).catch(console.error);

    const data = await response.json(); // Wait for response in JSON
    const res = data.message.content // Then pick up message content (here is message.content; differs from OpenAI)

    context.push({role:'user',content:prompt}) // Push contents to context for future prompts
    context.push({role:'assistant',content:res})
    return res // And return response
    } catch (err) {console.error(err)}
}*/

module.exports = {oaiGenerate}
