const sql = require('./database.js');

async function addUser(discordId){

    try {
            let verif = await sql`SELECT discordid FROM users WHERE discordid = ${discordId}`;
            
            if(verif[0]){
                return "already registed!";

            } else{
                const result = await sql`
                INSERT INTO users (discordid, bal, value)
                VALUES (${discordId},0 ,0)
                `;

                return result[0];
            }
            
            return;
            
    } catch (error) {
        console.log(error);
        return "Error !";
    }
    
}

module.exports = addUser;