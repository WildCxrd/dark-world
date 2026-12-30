/**
 * @fileoverview Implements the main menu and options-panel state transitions
 * for Dark World. It toggles menu visibility, builds volume sliders, persists
 * saved volume choices, and controls mute state.
 */

showsMainMenu = true;
showsOptionsMenu = false;
showsControls = false;
showsHowToPlay = false;

sliders = [];

/**
 * Toggles the shared mute setting, persists it, refreshes the sound icon,
 * updates the global audio manager, and blurs the sound button.
 * @returns {void}
 * @sideeffect Updates Config.isMuted and local storage, changes DOM/UI state,
 * and toggles all managed audio mute.
 */
function toggleSound() {
    const soundToggleButton = document.getElementById("soundToggleButton");
    Config.isMuted = !Config.isMuted;
    Config.saveInLocalStorage();
    setSoundToggleButtonImage();
    AudioPlayerManager.toggleMute();
    soundToggleButton.blur();
}

/**
 * Switches from the main menu to the options menu. When opening options, it
 * creates four Slider instances connected to the effects, footsteps, voice,
 * and music Config fields.
 * @returns {void}
 * @sideeffect Toggles menu visibility and replaces the global sliders array.
 */
function toggleOptions() {
    toggleMainMenu();
    toggleOptionsMenu();

    if (showsOptionsMenu) {
        sliders = [new Slider(document.getElementById("effectsVolumeLabel"), document.getElementById("effectsVolumeSlider"), document.getElementById("effectsVolumeText"), "Effects", "effectsVolume"),
        new Slider(document.getElementById("footstepsVolumeLabel"), document.getElementById("footstepsVolumeSlider"), document.getElementById("footstepsVolumeText"), "Footsteps", "footstepsVolume"),
        new Slider(document.getElementById("voiceVolumeLabel"), document.getElementById("voiceVolumeSlider"), document.getElementById("voiceVolumeText"), "Voice", "speechVolume"),
        new Slider(document.getElementById("musicVolumeLabel"), document.getElementById("musicVolumeSlider"), document.getElementById("musicVolumeText"), "Music", "musicVolume")];
    }
}

/**
 * Switches from the main menu to the controls menu.
 * @returns {void}
 * @sideeffect Toggles main-menu and controls-menu visibility state.
 */
function toggleControls() {
    toggleMainMenu();
    toggleControlsMenu();
}

/**
 * Switches from the main menu to the how-to-play menu.
 * @returns {void}
 * @sideeffect Toggles main-menu and how-to-play visibility state.
 */
function toggleHowToPlay() {
    toggleMainMenu();
    toggleHowToPlayMenu();
}

/**
 * Toggles the main menu between flex display and none while flipping
 * showsMainMenu.
 * @returns {void}
 * @sideeffect Changes mainMenu display and showsMainMenu.
 */
function toggleMainMenu() {
    const mainMenu = document.getElementById("mainMenu");
    showsMainMenu ? mainMenu.style.display = "none" : mainMenu.style.display = "flex";
    showsMainMenu = !showsMainMenu;
}

/**
 * Toggles the options menu between flex display and none while flipping
 * showsOptionsMenu.
 * @returns {void}
 * @sideeffect Changes optionsMenu display and showsOptionsMenu.
 */
function toggleOptionsMenu() {
    const optionsMenu = document.getElementById("optionsMenu");
    showsOptionsMenu ? optionsMenu.style.display = "none" : optionsMenu.style.display = "flex";
    showsOptionsMenu = !showsOptionsMenu;
}

/**
 * Toggles the controls menu between flex display and none while flipping
 * showsControls.
 * @returns {void}
 * @sideeffect Changes controlsMenu display and showsControls.
 */
function toggleControlsMenu() {
    const controlsMenu = document.getElementById("controlsMenu");
    showsControls ? controlsMenu.style.display = "none" : controlsMenu.style.display = "flex";
    showsControls = !showsControls;
}

/**
 * Toggles the how-to-play menu between flex display and none, resets its scroll
 * position to the top, and flips showsHowToPlay.
 * @returns {void}
 * @sideeffect Changes howToPlayMenu display/scroll and showsHowToPlay.
 */
function toggleHowToPlayMenu() {
    const howToPlayMenu = document.getElementById("howToPlayMenu");
    showsHowToPlay ? howToPlayMenu.style.display = "none" : howToPlayMenu.style.display = "flex";
    howToPlayMenu.scrollTo({ top: 0, left: 0, behavior: "instant" })
    showsHowToPlay = !showsHowToPlay;
}

/**
 * Copies each slider's current value into Config, saves all configuration to
 * local storage, and closes the options menu.
 * @returns {void}
 * @sideeffect Updates Config volumes, writes local storage, and toggles options UI.
 */
function saveOptions() {
    this.sliders.forEach(slider => slider.saveToConfig());
    Config.saveInLocalStorage();
    this.toggleOptions();
}