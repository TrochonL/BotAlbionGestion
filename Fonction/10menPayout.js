

async function tenMenPayout(RL, Players, scout, value, map_fee, scout_regear = 0, scout_err = 0,) {
    let totalValue = value;

    const scoutPercent = (10 - scout_err < 0) ? 0 : 10 - scout_err
    let balScoot = totalValue * scoutPercent / 100;
    totalValue -= totalValue * scoutPercent / 100;

    totalValue-= map_fee + scout_regear;

    let balPlayers = [];
    const split = Players.length;

    for (let i = 0; i < split; i++) {
        balPlayers[i] = 0;
    }
    
 
    if(totalValue > 40000000){
        balPlayers[0] += 40000000 * 5/100;
        totalValue -= 40000000 * 5/100;
    }

    for (let i = 0; i < split; i++) {
        balPlayers[i] += totalValue/split;
    }


    console.log(balPlayers);
    

    
    

    
    
}

module.exports = tenMenPayout;