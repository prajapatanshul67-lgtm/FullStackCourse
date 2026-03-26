// let lists = ["experience","education","licenses","skills",]
// let messages = [
//     "Hey, how's it going?",
//     "I'm great, thank you! How about you?",
//     "All good. Been working on my portfolio lately."
// ]
// let newMessage = "Same here!"
// messages.push(newMessage)
// console.log(messages)
// messages.pop()
// console.log(messages)() 

// for (let count = 10; count < 21; count += 1) {
//     console.log(count)
// }

// let cards = [7,3,9]
// for(let i = 0; i < cards.length; i++){
//     console.log(cards[i])
// }
// let player1Time = 102
// let player2Time = 107

// function totalRaceTime() {
//     return player1Time + player2Time
// }
 
// totalTime = totalRaceTime()
// console.log(totalTime)


// let randomNumber = Math.floor(Math.random()*6 + 1)
// console.log(randomNumber)
// if (likesDocumentaries === true || likesaStartups === true) {
//     recommendMovie()
// }


// let airbnb = {
//     swimmingPool: true,
//     favbreakfast: "Chukvasu",
//     price: 2135,
//     lunchStuff: ["dall","daalu","dddd"]
// }
// console.log(airbnb.lunchStuff)


// let person = {
//     name: "Anshul",
//     age: 18,
//     country: "India"
// }
// function logData() {
//     string = person.name + " is " + person.age + " years and live in " + person.country
//     console.log(string)
// }
// logData()

// let age = 55
// if(age < 6){
//     console.log("free")
// } else if ( age > 6 && age < 17) {
//     console.log("child discount")
// } else if ( age > 18 && age < 26) {
//     console.log("student discount")
// } else if( age > 27 && age < 66) {
//     console.log("full price")
// } else {
//     console.log("senior citizen discount")
// }
 
// let largeCountries = ["Tuvalu","India","USA","Indonesia","Monaco"]
// for (let i=0; i<largeCountries.length; i++) {
//     console.log(largeCountries[i])
// }
// largeCountries.pop()
// largeCountries.push("Pakistan")
// largeCountries.shift()
// largeCountries.unshift("China")
// for (let i=0; i<largeCountries.length; i++) {
//     console.log(largeCountries[i])
// }

// let dayOfMonth = 13
// let weekday = "Friday"

// if(dayOfMonth === 13 && weekday === "Friday") {
//     console.log("😱")
// }


// let hands = ["rock","paper","scissor"]
// function handsrck() {
//     let randomNumber = Math.floor(Math.random()*3) 
//     return hands[randomNumber]
// }
// let result = handsrck()
// console.log(result)
let fruit = ["apple","orange","apple","apple","orange","orange","apple"]
let appleShelf = []
let orangeShelf = []
for(let i=0; i<fruit.length; i++){
    if(fruit[i] === "apple") {
        appleShelf.push(fruit[i])
    }
    else {
        orangeShelf.push(fruit[i])
    }
}
for(let i=0; i<appleShelf.length; i++){
    console.log(appleShelf[i])
}


