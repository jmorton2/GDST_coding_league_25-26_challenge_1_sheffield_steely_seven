/**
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
