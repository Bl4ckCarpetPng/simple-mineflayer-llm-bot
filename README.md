# Simple AI Mineflayer bot
## Description
A simple Mineflayer LLM bot. What did you expect here?
## Usage
Clone this repo in your favorite way, then
```
# cd somehow to bot root, then install dependencies
npm i
# Configure config.json for your needs, check out index.js and api.mjs, then
node index.js
```
Join target server and then enter `.help` (without third-party clients) to see commands.
If you're sure that LLM backend was correctly set up and you have a working model with working API, try `.ask Hello, World!` and wait for reply.
## Warnings
1. You have to modify JS files a bit to use your own backend. If you have little to no JavaScript knowledge, let LLM do it. Who knows what will happen if you do this way.
2. You are the only one responsible for third-party API usage.
