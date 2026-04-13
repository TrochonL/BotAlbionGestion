const tenMenPayout = require('./../Fonction/10menPayout')
const createCSVFromDatabase = require('./../Fonction/createCSVFromDatabase')


module.exports = {

    name : "test",
    description: "test mes fonction",
    options: [{
        name: "value", 
        type : "number", 
        description : "value test", 
        required: false
    }],

    async run(bot, interaction){
        //await tenMenPayout("jean","test",[0,0,0], 0,1800000,0,0);
        createCSVFromDatabase();
    }

}