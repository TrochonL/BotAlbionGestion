const http = require("http");
const { Client, IntentsBitField, Collection } = require('discord.js');
const loadCommands = require("./Loader/loadCommands")
const loadEvents = require("./Loader/loadEvents")
require('dotenv').config();

const intents = new IntentsBitField(3276799);
const bot = new Client({intents});

bot.commands = new Collection();


bot.login(process.env.TOKEN_BOT);
loadCommands(bot);
loadEvents(bot);

http.createServer(
    (req, res) =>{
        res.end("OK");
}).listen(3000);


