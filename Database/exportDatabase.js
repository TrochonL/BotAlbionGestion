const sql = require('./database.js');

async function exportDatabase(){

    try {
        return await sql`SELECT * FROM users`;
            
    } catch (error) {
        console.log(error);
        return "Error !";
    }
}

module.exports = exportDatabase;