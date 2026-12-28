const KEYBOARD = new Keyboard();

let gameCanvas;
let uiCanvas;
let fadeCanvas;
let world;

function init() {
    KEYBOARD.bindTouchButtonsEvents();
    Config.loadFromLocalStorage();
    this.setSoundToggleButtonImage();
    gameCanvas = document.getElementById("gameCanvas");
    uiCanvas = document.getElementById("uiCanvas");
    fadeCanvas = document.getElementById("fadeCanvas");

    if (world != null) {
        resetCurrentGame();
    }

    world = new World(gameCanvas, uiCanvas, fadeCanvas, KEYBOARD);
    world.toggleGlobalDebugBoxes();
}

function setSoundToggleButtonImage() {
    const soundToggleImg = document.getElementById("soundToggleImg");

    if (Config.isMuted) {
        soundToggleImg.src = "assets/icons/sound_off.svg";
        soundToggleImg.alt = "A speaker icon with a cross in front of it."
    } else {
        soundToggleImg.src = "assets/icons/sound_on.svg";
        soundToggleImg.alt = "A speaker icon with sound coming out of it."
    }
}

function resetCurrentGame() {
    world.destroy();
    world = null;

    const menuOverlay = document.getElementById("menuOverlay");
    menuOverlay.style.display = null;

    const fadeCanvasContext = fadeCanvas.getContext("2d");
    fadeCanvasContext.clearRect(0, 0, fadeCanvas.width, fadeCanvas.height);

    const gameMessageText = document.getElementById("gameMessageText");
    gameMessageText.style.display = null;

    const wonWrapper = document.getElementById("wonWrapper");
    wonWrapper.style.display = null;

    const gameOverWrapper = document.getElementById("gameOverWrapper");
    gameOverWrapper.style.display = null;
}

function startGame() {
    const menuOverlay = document.getElementById("menuOverlay");
    menuOverlay.style.display = "none";
    world.start();
}