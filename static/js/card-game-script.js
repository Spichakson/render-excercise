"use strict";

const card1 = document.querySelector("#card_1")
const card2 = document.querySelector("#card_2")
const between_selector = document.getElementById("selector_between")
const beyond_selector = document.getElementById("selector_beyond")

const action_display = document.getElementById("action_side")
const result_window = document.getElementById("result_window")

const card_selector = document.getElementById("card_selector")


let win_check = true





function cardsRandom() {
  const max_cards = 25;

  let number1 = Math.floor(Math.random() * 20) + 1;
  let number2 = Math.floor(Math.random() * 20) + 1;

  if (Math.abs(number1 - number2) <= 1) {
    if (number1 >= number2) {
      number1 = Math.min(max_cards, number1 + 5);
    } else {
      number2 = Math.min(max_cards, number2 + 5);
    }
  }

  if (number1 === number2) {
    number2 = number1 > 1 ? number1 - 1 : number1 + 1;
  }

  card1.textContent = String(number1);
  card2.textContent = String(number2);

  console.log("New cards: ", number1, number2)
}

function getCardsValue() {
    const val1 = Number(card1.textContent)
    const val2 = Number(card2.textContent)

    if(Number.isNaN(val1) || Number.isNaN(val2) || val1 === val2) {
        return null;
    }

    return {
        min: Math.min(val1, val2),
        max: Math.max(val1, val2)
    };
}

function getWinValue() {
    return Math.floor(Math.random() * 10) * 2 + 1;
}

function playBetween() {
    const win_value = getWinValue()
    const cards_value = getCardsValue()

    win_check = cards_value !== null && win_value > cards_value.min && win_value < cards_value.max;
    console.log({win_value, win_check});
    show_result(win_value)
}

function playBeyond() {
    const win_value = getWinValue()
    const cards_value = getCardsValue()

    win_check = cards_value !== null && (win_value < cards_value.min || win_value > cards_value.max);

    console.log({win_value, win_check})
    show_result(win_value)
}

function cardsToResult() {
    action_display.style = "visibility: hidden"
    result_window.style = "display: flex"

}

function resultToCards() {
    result_window.style = "display: none"
    action_display.style = "visibility: visible"
    
}



function show_result(number) {
    if (win_check === false) {
    
    cardsToResult()    
    result_window.style.backgroundColor = "red"
    result_window.textContent = `${number}.YOU LOSE`
    } else if (win_check === true) {
    cardsToResult()    
    result_window.style.backgroundColor = "lightgreen"
    result_window.textContent = `${number}.YOU WIN`
    }
 
}

cardsRandom()

between_selector.addEventListener("click", (evt) => {
    evt.preventDefault()
    playBetween()

    setTimeout(function () {
    resultToCards()
   
    cardsRandom()
    }, 2500)
    
    

})

beyond_selector.addEventListener("click", (evt) => {
    evt.preventDefault()
    playBeyond()

    setTimeout(function () {
    resultToCards()
    
    cardsRandom()
    }, 2500)
    

})



