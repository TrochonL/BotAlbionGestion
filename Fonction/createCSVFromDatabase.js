const fs = require("fs");
const exportDatabase = require("../Database/exportDatabase");

async function createCSVFromDatabase() {
    let data = await exportDatabase();

    let header = Object.keys(data[0]).join(",");
    let row = data.map(obj => Object.values(obj).join(",")); 
    let csv = [header, ...row].join("\n");

    //fs.writeFileSync("./../Temps/exportDatabase.csv", csv);
}

module.exports = createCSVFromDatabase;