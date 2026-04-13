const sql = require('./database.js');

async function removeUser(discordId){

    try {
            let verif = await sql`SELECT discordid FROM users WHERE discordid = ${discordId}`;

            if(!verif[0]){
                return "Member doesn't registred";

            } else{
                const result = await sql`
                DELETE FROM users WHERE discordid = ${discordId}
                `;

                return result[0];
            }
            
            return;
            
    } catch (error) {
        console.log(error);
        return "Error !";
    }
    
}

module.exports = removeUser;