const resetBal = require('./../Database/resetBal');


module.exports = {

    name : "reset_bal",
    description: "user's bal = 0",
    options: [{
            name: "membre", 
            type : "user", 
            description : "id du membres", 
            required: true
        }],

    async run(bot, message, args) {
        const result = await resetBal(args.get("membre").user.id);
        if (result){
            message.reply(result);
        } else {
            message.reply(`Bal from ${args.get("membre").user.username} reseted`);
        }
    }
}
