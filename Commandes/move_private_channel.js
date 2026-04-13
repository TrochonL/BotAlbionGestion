const findName = require('./../Fonction/findName');

module.exports = {
    name: "move_private_channel",
    description : "move users to private channel",
    options : [],

    async run(bot, interaction){
        const sourceChannel = await interaction.guild.channels.cache.get('1465319610327761019');
        const targetChannel = await interaction.guild.channels.cache.get('1467929586686890084');
        const historyChannel = await interaction.guild.channels.cache.get('1486817213578219602');
        
        
        if(sourceChannel.members.first()){
            let response = ""
            
            //response += Date.now());
            //console.log(Date.now().toString().Parse());

            
            sourceChannel.members.each(async (user) => {
                user.voice.setChannel(targetChannel);
                //response += await findName(user) + `\n`;
            })
            //historyChannel.send(resonse);
            interaction.reply("User's moved");
        } else {
            interaction.reply("voided Voice")
        }

        return;
    }
}