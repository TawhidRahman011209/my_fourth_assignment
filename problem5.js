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