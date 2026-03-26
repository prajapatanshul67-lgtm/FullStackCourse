let cards = []
let hasBlackJack = false
let isAlive = false
let sum = 0
let message = ""
let messageEl = document.querySelector("#message-el");
let sumEl = document.querySelector("#sum-el");
let cardsEl = document.querySelector("#cards-el");
let playerEl = document.querySelector("#player-el")

let player = {
    name: "Anshul",
    chips: 145
}

playerEl.textContent =   player.name + ": "  + "$" + player.chips

function getRandomCard() {
    let randomNumber = Math.floor(Math.random()*13) + 1
    if(randomNumber === 1) return 11
    else if(11 <= randomNumber && randomNumber <= 13) return 10
    return randomNumber
}
 
function startGame()  {
    isAlive = true
    firstCard = getRandomCard()
    secondCard = getRandomCard()
    cards.push(firstCard)
    cards.push(secondCard)
    sum = firstCard + secondCard
    renderGame()
}

function renderGame() {
    cardsEl.textContent = "Cards: "  
    for (let i=0; i<cards.length; i++) {
        cardsEl.textContent += cards[i] + " "
    }
    sumEl.textContent = "Sum: " + sum
    if(sum<=20) {
        message = "Do you want to draw a new card? "
    }
    else if (sum===21) { 
        message = "wohoo! You've got blackjack! "
        hasBlackJack = true
    }
    else {
        message = "You're out of the game! "
        isAlive = false
    }
    messageEl.textContent = message;    
    
}
function newCard() {
    if(isAlive === true && hasBlackJack === false){
    setCard()
    }
}
function setCard() {
    let card = getRandomCard()
    sum += card
    cards.push(card)
    startGame()
}

