showsMainMenu = true;
showsOptionsMenu = false;
showsControls = false;
showsHowToPlay = false;

sliders = [];

function toggleSound() {
    const soundToggleButton = document.getElementById("soundToggleButton");
    Config.isMuted = !Config.isMuted;
    Config.saveInLocalStorage();
    setSoundToggleButtonImage();
    AudioPlayerManager.toggleMute();
    soundToggleButton.blur();
}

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

function toggleControls() {
    toggleMainMenu();
    toggleControlsMenu();
}

function toggleHowToPlay() {
    toggleMainMenu();
    toggleHowToPlayMenu();
}

function toggleMainMenu() {
    const mainMenu = document.getElementById("mainMenu");
    showsMainMenu ? mainMenu.style.display = "none" : mainMenu.style.display = "flex";
    showsMainMenu = !showsMainMenu;
}

function toggleOptionsMenu() {
    const optionsMenu = document.getElementById("optionsMenu");
    showsOptionsMenu ? optionsMenu.style.display = "none" : optionsMenu.style.display = "flex";
    showsOptionsMenu = !showsOptionsMenu;
}

function toggleControlsMenu() {
    const controlsMenu = document.getElementById("controlsMenu");
    showsControls ? controlsMenu.style.display = "none" : controlsMenu.style.display = "flex";
    showsControls = !showsControls;
}

function toggleHowToPlayMenu() {
    const howToPlayMenu = document.getElementById("howToPlayMenu");
    showsHowToPlay ? howToPlayMenu.style.display = "none" : howToPlayMenu.style.display = "flex";
    howToPlayMenu.scrollTo({ top: 0, left: 0, behavior: "instant" })
    showsHowToPlay = !showsHowToPlay;
}

function saveOptions() {
    this.sliders.forEach(slider => slider.saveToConfig());
    Config.saveInLocalStorage();
    this.toggleOptions();
}