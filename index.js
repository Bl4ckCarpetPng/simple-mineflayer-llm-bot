const mf = require('mineflayer')// Imports
const api = require('./api.mjs')
const config = require('./config.json')

const whitelist = config.whitelist
var sysprompt = config.sysprompt
var model = config.model
var llmTemp = config.temperature
var context = []; // global context; not stored anywhere

// Create bot
const bot = mf.createBot({version: false, host: config.host, port: config.port, username: config.user, auth: 'offline'})
context.push({role: 'system',content: sysprompt}); // Push system prompt to context

function resSplitter(str, n) { //split helper
    let segments = []; let i = 0;
    while (i < str.length) { segments.push(str.slice(i, i + n)); i += n; }
    return segments;
}

// Actual stuff
function resetContext(context) {context=[];bot.chat('Cleaned context.')} // reset context
function setModel(name) {model=name;bot.chat('Model set to: '+name)} // change model

// Don't mind me doing random choices for options; if it works - it works
async function generate(message, context) {try{
    let prompt = message.replace(".talk ", "") // yes.
    const reply = api.oaiGenerate(model, prompt, context, llmTemp) // Replace it with your generator
    if (res.length >= 255) { // servers don't accept more than 255 chars
        let msgs = resSplitter(res,255)
        for (const msg of msgs) {await new Promise(resolve => setTimeout(resolve, 2500));bot.chat(msg)} // send 1 piece every 2.5s
        return
    }
    bot.chat(reply)
}catch (err) {console.error(err);bot.chat('Error while fetching response. Please check logs')}
}

function modelManage(text) {
    switch (text[1]) { // Add your models here
        case "gpt5":setModel("gpt-5-chat-latest");break;
        //case "gpt5.2":setModel("gpt-5.2");break;
        case "gpt-4o":setModel(text[1]);break;
        //case "llama-4-maverick":setModel(text[1]);break;
        default: bot.chat('Current model: '+model);break
    }
}

function setSysPrompt(message, context) {
    try {
        let prompt = message.replace(".sys ", "")
        if (prompt == "") {bot.chat('System prompt: '+sysprompt);return}
        resetContext(context)
        sysprompt = prompt
        context.push({role:'system',content:sysprompt});
        bot.chat('System prompt set')
    } catch (err) {console.error(err)}
}

function manageLlmTemp(text, llmTemp) {
    //const llmt = 0
    if (!text[1] | text[1] == "") return bot.chat('Current temperature: '+llmTemp.toString())
    try {
        let llmt = parseFloat(text[1])
        if (llmt < 0.1 | llmt > 2) return bot.chat('Failed: Overheated')
        llmTemp = llmt
    } catch (e) {console.warn(e);bot.chat('Failed: NaN');return}
    return bot.chat('Set temperature to '+text[1])
}

bot.on('chat', async (username, message) => {
    const text = message.split(" ");let command = text[0];
    console.log('<'+username+'> '+message)
    if (username === bot.username) return // No self-awareness
    if (!whitelist.includes(username)) return // Only accept players from whitelist
    if (command == '.model') modelManage(text) // Yes. If's only
    if (command == '.help') bot.chat(".model <MODELNAME> - choose model; .reset-context - reset context; .ask [PROMPT] - make LLM talk; .sys [SYS_PROMPT] - change system prompt; .temp - Temperature")
    if (command == '.reset-context') resetContext(context)
    if (command == '.temp') manageLlmTemp(text, llmTemp)
    if (command == '.ask') generate(message, context) // Even here.
    if (command == '.sys') setSysPrompt(message, context)
})

bot.on('kicked', (reason) => console.log('Kicked from server: '+reason))
bot.on('playerJoined', (player) => console.log(player.username+' joined the server'))
bot.on('playerLeft', (player) => console.log(player.username+' left the server'))
