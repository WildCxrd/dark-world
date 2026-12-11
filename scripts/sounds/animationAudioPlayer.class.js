class AnimationAudioPlayer {
    soundFilesSources = [];
    random;

    currentlyPlayingAudio;
    lastPlayedSoundFileSrc = "";

    constructor(soundFilesSources, random = true) {
        this.soundFilesSources = soundFilesSources;
        this.random = random;
    }

    async play(animationType) {
        if (this.soundFilesSources?.length > 0) {
            let soundFileSrc;

            if (this.random) {
                const randomIndex = Math.floor(Math.random() * this.soundFilesSources.length);
                soundFileSrc = this.soundFilesSources[randomIndex];
            } else if (this.lastPlayedSoundFileSrc != "") {
                const lastSoundIndex = this.soundFilesSources.indexOf(this.lastPlayedSoundFileSrc);

                if (lastSoundIndex > this.soundFilesSources.length - 1) {
                    soundFileSrc = this.soundFilesSources[0];
                } else {
                    soundFileSrc = this.soundFilesSources[lastSoundIndex + 1];
                }
            }
            else {
                soundFileSrc = this.soundFilesSources[0];
            }

            this.sound = new Audio(soundFileSrc);
            this.sound.volume = Config.getVolumeForAnimationSound(animationType);

            try {
                const playSoundPromise = await this.sound.play();
            } catch (error) {
            }

            this.lastPlayedSoundFileSrc = soundFileSrc;
        }
    }

    stop() {
        if (this.currentlyPlayingAudio != null) {
            this.currentlyPlayingAudio.pause();
            this.currentlyPlayingAudio.currentTime = 0;
        }
    }
}