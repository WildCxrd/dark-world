const KEYBOARD = new Keyboard();

let gameCanvas;
let context;
let world;

function init() {
    gameCanvas = document.getElementById("gameCanvas");
    context = gameCanvas.getContext("2d");
    world = new World(gameCanvas, KEYBOARD);
}

window.addEventListener("keydown", (event) => {
    console.log(`keydown: ${event.code}`);
    setKeyboard(event.code, true);
});

window.addEventListener("keyup", (event) => {
    console.log(`keyup: ${event.code}`);
    setKeyboard(event.code, false);
});

function setKeyboard(keyCode, value) {
    switch (keyCode) {
        case "ArrowRight":
            KEYBOARD.RIGHT = value;
            break;
        case "KeyD":
            KEYBOARD.RIGHT = value;
            break;
        case "ArrowLeft":
            KEYBOARD.LEFT = value;
            break;
        case "KeyA":
            KEYBOARD.LEFT = value;
            break;
        case "ArrowUp":
            KEYBOARD.UP = value;
            break;
        case "KeyW":
            KEYBOARD.UP = value;
            break;
        case "ShiftLeft":
            KEYBOARD.SHIFT_LEFT = value;
            break;
        case "SPACE":
            KEYBOARD.SPACE = value;
            break;
        default:
            break;
    }
}

function toggleSpriteSheetRectangles(){
    world.character.toggleSpriteSheetRectangle();
    world.enemies.forEach(enemy => {
        enemy.toggleSpriteSheetRectangle();
    });
}