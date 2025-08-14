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
