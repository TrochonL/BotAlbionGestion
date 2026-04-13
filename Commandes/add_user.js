const addUser = require('./../Database/addUser');

module.exports = {

    name : "add_user",
    description: "Add user from database",
    options: [{
            name: "membre", 
            type : "user", 
            description : "id du membres", 
            required: true
        }],

    async run(bot, message, args) {
        const result = await addUser(args.get("membre").user.id);
        if (result){
            message.reply(result);
        } else {
            message.reply("User Imported");
        }
    }
}

//const broonserv = await message.guild.members.cache.get(user).nickname; // use ID to find Username