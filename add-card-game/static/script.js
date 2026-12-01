"use strict";

const card1 = document.getElementById("card_1")
const card2 = document.getElementById("card_2")
const between_selector = document.getElementById("selector_between")
const beyond_selector = document.getElementById("selector_beyond")

const action_display = document.getElementById("action_side")
const result_window = document.createElement("p")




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
    show_result()
}



function show_result(number) {
    if (win_check === false) {
    action_display.innerHTML = " "
    action_display.append(result_window)
    action_display.classList.add("result_display")
    result_window.classList.add("result_window")
    result_window.style = "background-color: red";
    result_window.textContent = `${number}.YOU LOSE`

    } else if (win_check === true) {
    action_display.innerHTML = " "
    action_display.append(result_window)
    action_display.classList.add("result_display")
    result_window.classList.add("result_window")
    result_window.textContent = `${number}.YOU WIN`
    
    }


    
}

cardsRandom()

between_selector.addEventListener("click", (evt) => {
    evt.preventDefault()
    playBetween()
    setTimeout(function () {
        action_display = document.getElementById("action_side")
        cardsRandom()
    }, 2500)

})

beyond_selector.addEventListener("click", (evt) => {
    evt.preventDefault()
    playBeyond()
    setTimeout(function () {
        action_display = document.getElementById("action_side")
        cardsRandom()
    }, 2500)
    
})



