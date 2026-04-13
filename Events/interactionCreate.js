const { InteractionType } = require("discord.js")

module.exports = async (bot, interaction ) => {
if(interaction.type === InteractionType.ApplicationCommand){

    let command = require(`../Commandes/${interaction.commandName}`);
    command.run(bot, interaction, interaction.options);
}

}