class AudioPlayer {
    currentlyPlayingAudio;
    lastPlayedSoundFileSrc = "";

    async play(soundFileSrc, volume, loop = true) {
        this.currentlyPlayingAudio = new Audio(soundFileSrc);
        this.currentlyPlayingAudio.volume = volume;
        this.currentlyPlayingAudio.loop = loop;

        try {
            const playSoundPromise = await this.currentlyPlayingAudio.play();
            this.lastPlayedSoundFileSrc = soundFileSrc;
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