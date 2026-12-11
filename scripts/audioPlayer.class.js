class AudioPlayer {
    currentlyPlayingAudio;

    async play(soundFileSrc, loop = true) {
        this.currentlyPlayingAudio = new Audio(soundFileSrc);
        this.currentlyPlayingAudio.volume = Config.musicVolume;
        this.currentlyPlayingAudio.loop = loop;

        try {
            const playSoundPromise = await this.currentlyPlayingAudio.play();
        } catch (error) {
        }
    }

    stop() {
        if (this.currentlyPlayingAudio != null) {
            this.currentlyPlayingAudio.pause();
            this.currentlyPlayingAudio.currentTime = 0;
        }
    }
}