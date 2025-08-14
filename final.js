function totalFine( fare ) {
    // You have to write your code here

     if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }

  const surcharge = 20/100; 
  const serviceCharge = 30;  

  const total = fare + (fare * surcharge) + serviceCharge;
  return total;
}

//const fine = totalFine(200)
//console.log(fine)



function  onlyCharacter( str ) {
    // You have to write your code here

  if (typeof str !== "string") {
        return "Invalid";
    }

    let noSpaces = str.split(' ');
    let removedSpaces = noSpaces.join('');

    let result = "";

    for (let i = 0; i < removedSpaces.length; i++) {
        let space = removedSpaces[i];

        if (space === space.toLowerCase()) {
            result += space.toUpperCase();
        } else {
            result += space;
        }
    }
    return result;
}

//const input = onlyCharacter(" h e llo wor   ld")
//console.log(input)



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



function  isSame(arr1 , arr2 ) {
    // You have to write your code here

    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }

    if (arr1.length !== arr2.length){
        return false;
    }

    for (let i = 0; i < arr1.length; i++){
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }

    return true;
}

//const array = isSame([1, 2, 3] , [1 , 2 , 3])
//console.log(array)



function  resultReport( marks ) {
      // You have to write your code here
      if (!Array.isArray(marks)) {
        return "Invalid";
    }

    if (marks.length === 0) {
        return { finalScore: 0, pass: 0, fail: 0 };
    }

    let Total = 0;
    let PassCount = 0;
    let FailCount = 0;

    for (let i = 0; i < marks.length; i++) {
        Total += marks[i];
        if (marks[i] >= 40) {
            PassCount++;
        } else {
            FailCount++;
        }
    }

    let average = Math.round(Total / marks.length);

    return {
        finalScore: average, pass: PassCount, fail: FailCount
      };
}

//const result = resultReport([98, 87, 67, 91, 92, 33, 87])
//console.log(result)
