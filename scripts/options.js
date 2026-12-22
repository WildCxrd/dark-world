showsMainMenu = true;
showsOptionsMenu = false;
sliders = [];

function toggleOptions() {
    toggleMainMenu();
    toggleOptionsMenu();

    if (showsOptionsMenu) {
        sliders = [new Slider(document.getElementById("effectsVolumeLabel"), document.getElementById("effectsVolumeSlider"), document.getElementById("effectsVolumeText"), "Effects", "effectsVolume"),
        new Slider(document.getElementById("footstepsVolumeLabel"),document.getElementById("footstepsVolumeSlider"), document.getElementById("footstepsVolumeText"), "Footsteps", "footstepsVolume"),
        new Slider(document.getElementById("voiceVolumeLabel"), document.getElementById("voiceVolumeSlider"), document.getElementById("voiceVolumeText"), "Voice", "speechVolume"),
        new Slider(document.getElementById("musicVolumeLabel"),document.getElementById("musicVolumeSlider"), document.getElementById("musicVolumeText"), "Music", "musicVolume")];
    }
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

function saveOptions() {
    this.sliders.forEach(slider => slider.saveToConfig());
    this.toggleOptions();
}