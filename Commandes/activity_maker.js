const {StringSelectMenuBuilder, ButtonBuilder, ButtonStyle, ActionRowBuilder, MessageFlags} = require("discord.js");

module.exports = {

    name : "activity_maker",
    description: "Créer une activité",

    async run(bot, interaction){

        const select = new StringSelectMenuBuilder()
            .setCustomId('menu_test')
            .setPlaceholder('Choisis une option')
            .addOptions([
                { label: 'Option 1', value: 'opt1' },
                { label: 'Option 2', value: 'opt2' }
                ]);

        const button = new ButtonBuilder()
            .setCustomId('validate_test')
            .setLabel('Valider')
            .setStyle(ButtonStyle.Success);

        await interaction.reply({
            content:
                `/${interaction.commandName}`,
            components: [
                new ActionRowBuilder().addComponents(select),
                new ActionRowBuilder().addComponents(button)
                ],
            flags: MessageFlags.Ephemeral
            });



    }
}