

function generateSentence(desc,arr) {
    if(desc === "largest countries") {
        let largestCountries = ""
        for(let i=0;i<arr.lengthl; i++){
            largestCountries += arr[i] + " "
        }
        return `The 3 largest countries are ${largestCountries}`
    }
    else {
        let largests = ""
        for (let i=0;i<arr.length; i++){
            largests += arr[i] + " "
        }
        return `The 2 best fruits are ${largests}`
    }   
}
generateSentence("best fruits",["Apple","Bananas"])