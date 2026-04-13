const printBal = require('../Database/printBal');

async function searchBal(member) {
    let user = member;

    if(!user){
        return "Error user";
    } else {
        const result = await printBal(user.id);

        return result;
    }
}

module.exports = searchBal;