class AnimationAudioPlayer extends AudioPlayer {
    soundFilesSources = [];
    random;

    constructor(soundFilesSources, random = true) {
        super();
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

            super.play(soundFileSrc, Config.getVolumeForAnimationSound(animationType), false);
        }
    }
}