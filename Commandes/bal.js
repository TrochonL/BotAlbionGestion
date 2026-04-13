//const searchBal = require('../Fonction/searchBal');
const findName = require('../Fonction/findName');
const printBal = require('../Database/printBal');




module.exports = {

    name : "bal",
    description: "print bal from user's select or yourself",
    options: [{
            name: "membre", 
            type : "user", 
            description : "id du membres", 
            required: false
        }],

    async run(bot, message, args) {

        user = args.get("membre");
        if(!user){
            user = message;
        }

        const result = await printBal(user.user.id);

        if (typeof result == "number"){

            message.reply(`${await findName(user.member)}: ${result}$`);

        } else {

            message.reply(result);
        }

    }
}
