const sql = require('./database.js');

async function printUsers(){

    try {    
        const result = await sql`
        SELECT discordid, bal
        FROM users
        ORDER BY bal DESC
        `;
        return result; 
        
    } catch (error) {
        console.log(error);
        return "Error !";
    }
}

module.exports = printUsers;