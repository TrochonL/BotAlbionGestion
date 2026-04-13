const printUsers = require('./../Database/printUsers');
const findName = require('./../Fonction/findName');

module.exports = {

    name : "print_users",
    description: "Print All users",
    options: [],

    async run(bot, message) {
        let respons = "";
        let balTotal = 0;

        result = await printUsers();

        if (result){
            for (const i in result)
                {
                    balTotal += parseInt(result[i].bal);
                   
                    respons += 
                        await findName(message.guild.members.cache.get(result[i].discordid))
                        + " : " 
                        + result[i].bal 
                        + `\n`
                }

            respons += `\n\nTotal : ` + balTotal;   
            message.reply(respons)
        
        } else {
            message.reply("Error !");
        }
            
        
    }
}

//const broonserv = await message.guild.members.cache.get(result[i].discordid).nickname; // use ID to find Username