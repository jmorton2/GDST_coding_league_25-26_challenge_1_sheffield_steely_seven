/**
 * Times Table Quiz Instructions
 * 
 * This is a two player game.
 * 
 * Players take turns to reveal two numbers and then say the answer when the two numbers are multiplied.
 * 
 * After 10 goes the players can reveal their scores and find out who the winner is.
 * 
 * Controls:
 * 
 * Player 1 go first:
 * 
 * Press button A - reveal first number
 * 
 * Press button B - reveal second number
 * 
 * Then the player says the answer for multipliying the two numbers
 * 
 * SHAKE - to reveal answer
 * 
 * If player1 was correct, press Button A + B together to add 1 point
 * 
 * REPEAT above for player 2
 * 
 * If player2 is correct, press Logo to add 1 point.
 * 
 * Repeat all above steps until both players have had 10 goes.
 * 
 * To end the game:
 * 
 * Place the Micro:bit face down to:
 * 
 * See how many points each player scored
 * 
 * Then see who is the winner (or if it's a draw)
 * 
 * To start another game LONG PRESS THE LOGO BUTTON to reset scores
 */
input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    player1score = 0
    player2score = 0
})
input.onButtonPressed(Button.A, function () {
    number1 = randint(0, 12)
    basic.showNumber(number1)
})
input.onGesture(Gesture.ScreenDown, function () {
    basic.showString("P1 score" + player1score)
    basic.showString("P2 score" + player2score)
    if (player1score < player2score) {
        basic.showString("P1 WINS !!!")
    } else if (player1score > player2score) {
        basic.showString("P2 WINS !!!")
    } else {
        basic.showString("DRAW")
    }
    basic.showString("GAME OVER !!!")
})
input.onButtonPressed(Button.AB, function () {
    player1score += 1
})
input.onButtonPressed(Button.B, function () {
    number2 = randint(0, 12)
    basic.showNumber(number2)
})
input.onGesture(Gesture.Shake, function () {
    basic.showNumber(number1 * number2)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    player2score += 1
})
let number2 = 0
let number1 = 0
let player2score = 0
let player1score = 0
player1score = 0
player2score = 0
