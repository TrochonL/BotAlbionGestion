const { description, options } = require("./edit_bal");

module.exports = {
    name: "payout",
    description: "devide money between member of the PF ",
    options: [
        {
            name: "value", 
            type : "number", 
            description : "value of money", 
            required: true
        },
        {
            name: "raid_lead", 
            type : "user", 
            description : "RL of Raid", 
            required: true
        },
        {
            name: "scoot", 
            type : "user", 
            description : "scoot of Raid", 
            required: true
        },
        {
            name: "player1", 
            type : "user", 
            description : "player of Raid", 
            required: true
        },
        {
            name: "player2", 
            type : "user", 
            description : "player of Raid", 
            required: true
        },
        {
            name: "player3", 
            type : "user", 
            description : "player of Raid", 
            required: true
        },
        {
            name: "player4", 
            type : "user", 
            description : "player of Raid", 
            required: true
        },
        {
            name: "player5", 
            type : "user", 
            description : "player of Raid", 
            required: true
        },
        {
            name: "player6", 
            type : "user", 
            description : "player of Raid", 
            required: true
        },
        {
            name: "player7", 
            type : "user", 
            description : "player of Raid", 
            required: true
        },
        {
            name: "player8", 
            type : "user", 
            description : "player of Raid", 
            required: false
        },
        {
            name: "player9", 
            type : "user", 
            description : "player of Raid", 
            required: false
        }
    ],

    async run(bot,interaction, args){
            const value = args._hoistedOptions.filter(user => user.name.includes("player"));
            console.log(value);
        }
}