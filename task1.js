function mostFrequentChar(str){
    let = countObj = {};
    let maxChar = "";
    let maxCount = 0;
    for (let char of str){
        if(char === " ") continue;
        countObj[char] = (countObj[char] || 0) + 1;
        if(countObj[char] > maxCount){
            maxCount = countObj[char];
            maxChar = char;
        }
    }
    return {
        char : maxChar,
        max : maxCount
    };
} 

console.log(mostFrequentChar("javascript"));
console.log(mostFrequentChar("Salom dunyo"));