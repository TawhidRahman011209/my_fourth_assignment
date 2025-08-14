function  bestTeam( player1, player2 ) {
    // You have to write your code here

      if (typeof player1 !== "object" || typeof player2 !== "object") {
        return "Invalid";
    }

    const TotalFoulOfPlayer1 = player1.foul + player1.cardY + player1.cardR;
    const TotalFoulOfPlayer2 = player2.foul + player2.cardY + player2.cardR;

    if (TotalFoulOfPlayer1 > TotalFoulOfPlayer2) {
        return player2.name;
    } 
    else if (TotalFoulOfPlayer2 > TotalFoulOfPlayer1) {
        return player1.name;
    } 
    else {
        return "Tie";
    }
}

//const teams = bestTeam({ name: "Brazil", foul: 5, cardY: 1, cardR: 0 },{ name: "Argentina", foul: 7, cardY: 0, cardR: 0 })
//console.log(teams)
