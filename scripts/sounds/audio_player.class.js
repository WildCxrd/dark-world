class AudioPlayer {
    currentlyPlayingAudio;
    lastPlayedSoundFileSrc = "";
    initialVolume;

    fadeOutIntervall;
    fadeOutIntervallTimeout = 200;
    fadeOutVolumePerIntervall = 0.025;

    constructor() {
        AudioPlayerManager.register(this);
    }

    async playRandom(soundFileSources, volume, maxRandomNumber = 100, loop = true) {
        const randomNumber = Math.floor(Math.random() * maxRandomNumber);
        const randomIndex = Math.floor(randomNumber * soundFileSources.length / maxRandomNumber);
        const soundFileSrc = soundFileSources[randomIndex];

        await this.play(soundFileSrc, volume, loop);
    }

    async play(soundFileSrc, volume, loop = true) {
        this.initialVolume = volume;

        this.currentlyPlayingAudio = new Audio(soundFileSrc);
        this.currentlyPlayingAudio.volume = Config.isMuted ? 0 : volume;
        this.currentlyPlayingAudio.loop = loop;

        try {
            const playSoundPromise = await this.currentlyPlayingAudio.play();
            this.lastPlayedSoundFileSrc = soundFileSrc;
        } catch (error) {
        }
    }

    stop(fadeOut = false) {
        if (this.currentlyPlayingAudio != null) {
            if (fadeOut) {
                let newVolume = this.currentlyPlayingAudio.volume;
                this.fadeOutIntervall = setInterval(() => {
                    newVolume -= this.fadeOutVolumePerIntervall;
                    this.currentlyPlayingAudio.volume = newVolume >= 0 ? newVolume : 0;
                    if (this.currentlyPlayingAudio.volume == 0) {
                        this.currentlyPlayingAudio.pause();
                        this.currentlyPlayingAudio.currentTime = 0;
                        clearInterval(this.fadeOutIntervall);
                    }
                }, this.fadeOutIntervallTimeout);
            } else {
                this.currentlyPlayingAudio.pause();
                this.currentlyPlayingAudio.currentTime = 0;
            }
        }
    }
}