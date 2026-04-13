const removeUser = require('./../Database/removeUser');

module.exports = {

    name : "remove_user",
    description: "remove user from database",
    options: [{
            name: "membre", 
            type : "user", 
            description : "id du membres", 
            required: true
        }],

    async run(bot, message, args) {
        const result = await removeUser(args.get("membre").user.id);
        if (result){
            message.reply(result);
        } else {
            message.reply("User removed");
        }
    }
}
