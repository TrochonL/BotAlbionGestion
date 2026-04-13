const addUser = require('../Database/addUser');
const editBal = require('../Database/editBal');
const findName = require('../Fonction/findName');
const printBal = require('../Database/printBal');


module.exports = {

    name : "edit_bal",
    description: "Edit user's bal value",
    options: [{
            name: "membre", 
            type : "user", 
            description : "id du membres", 
            required: true
        },
        {
            name: "value", 
            type : "number", 
            description : "value", 
            required: true
        }],

    async run(bot, message, args) {
        let result = await editBal(args.get("membre").user.id, args.get("value").value);
        if (result == -1){
            addUser(args.get("membre").user.id);
            result = await editBal(args.get("membre").user.id, args.get("value").value);
        } 
        if(result){
            message.reply(result);
        } else {
            let result = `${await findName(args.get("membre").member)}: ${await printBal(args.get("membre").user.id) - args.get("value").value}$ -> ${await printBal(args.get("membre").user.id)}$`;
                if(args.get("membre").user.id == 748874334499766373 ){
                    result += `\nOH NON PAS <@748874334499766373>!!!!`
                }
            message.reply(result);

        }
    }
}