const sql = require('./database.js');

async function editBal(discordId, value){

    try {
            let verif = await sql`SELECT discordid FROM users WHERE discordid = ${discordId}`;

            if(!verif[0]){
                return -1;
            } else
            {
                const result = await sql`
                UPDATE users 
                SET bal = bal + ${value}
                WHERE discordid = ${discordId}
                `;

                return result[0];
            }
            
    } catch (error) {
        console.log(error);
        return "Error !";
    }
}

module.exports = editBal;