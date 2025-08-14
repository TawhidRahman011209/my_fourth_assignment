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