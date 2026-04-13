async function findName(user) {
    let member = "";

    try {
        if (user.nickname){
            member = user.nickname;
        }
        else if(user.user.globalName)
        {
            member = user.user.globalName;
        }
        else
        {
            member = user.user.username;
        }
    } catch (error) {
        console.log("this is not an user");
    }

    return member;
}

module.exports = findName;