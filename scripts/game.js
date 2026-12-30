/**
 * @fileoverview Bootstraps the Dark World page, binds global game controls,
 * creates the shared World instance, and resets or starts the active game.
 * It also coordinates fullscreen, sound-toggle UI, and reset of game overlays.
 */

const KEYBOARD = new Keyboard();

let gameCanvas;
let uiCanvas;
let fadeCanvas;
let world;

isFullScreen = false;

/**
 * Initializes page controls and the shared world. Existing world state is
 * destroyed before a fresh World is constructed from the three game canvases.
 * @returns {void}
 * @sideeffect Binds touch controls, loads saved configuration, updates sound UI,
 * caches canvas references, resets an existing world, and creates a new World.
 */
function init() {
    KEYBOARD.bindTouchButtonsEvents();
    this.bindGameSettingsButtonTouchEvents();
    Config.loadFromLocalStorage();
    this.setSoundToggleButtonImage();
    gameCanvas = document.getElementById("gameCanvas");
    uiCanvas = document.getElementById("uiCanvas");
    fadeCanvas = document.getElementById("fadeCanvas");

    if (world != null) {
        resetCurrentGame();
    }

    world = new World(gameCanvas, uiCanvas, fadeCanvas, KEYBOARD);
}

/**
 * Binds touch-start handlers to the sound and fullscreen settings buttons.
 * Each handler prevents the browser's default touch behavior before toggling.
 * @returns {void}
 * @sideeffect Adds touchstart listeners to two DOM elements.
 */
function bindGameSettingsButtonTouchEvents() {
    document.getElementById("soundToggleButton").addEventListener("touchstart", (event) => {
        event.preventDefault();
        toggleSound();
    });

    document.getElementById("fullscreenToggleButton").addEventListener("touchstart", (event) => {
        event.preventDefault();
        toggleFullscreen();
    });
}

/**
 * Updates the sound toggle icon and accessible alt text to match Config.isMuted.
 * @returns {void}
 * @sideeffect Changes the soundToggleImg src and alt attributes.
 */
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

/**
 * Destroys the current world and clears the game, menu, message, win, and
 * game-over UI state so init can create a fresh game.
 * @returns {void}
 * @sideeffect Stops world activity, nulls world, resets overlay display styles,
 * and clears the fade canvas.
 */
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

/**
 * Hides the main menu, starts the current world, and enables global debug boxes.
 * @returns {void}
 * @sideeffect Changes menuOverlay display and starts/updates world state.
 */
function startGame() {
    const menuOverlay = document.getElementById("menuOverlay");
    menuOverlay.style.display = "none";
    world.start();
    world.toggleGlobalDebugBoxes();
}

/**
 * Toggles the application's fullscreen flag and requests or exits browser
 * fullscreen. The settings button is blurred after the operation.
 * @returns {void}
 * @sideeffect Changes isFullScreen, invokes fullscreen APIs, and blurs the button.
 */
function toggleFullscreen() {
    isFullScreen = !isFullScreen;

    if (document.fullscreenElement) {
        document.exitFullscreen();
    } else {
        document.getElementById("gameSection").requestFullscreen();
    }

    document.getElementById("fullscreenToggleButton").blur();
}