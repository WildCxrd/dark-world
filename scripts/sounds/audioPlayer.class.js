class AudioPlayer {
    currentlyPlayingAudio;
    lastPlayedSoundFileSrc = "";

    async playRandom(soundFileSources, volume, maxRandomNumber = 100, loop = true) {
        const randomNumber = Math.floor(Math.random() * maxRandomNumber);
        const randomIndex = Math.floor(randomNumber * soundFileSources.length / maxRandomNumber);
        const soundFileSrc = soundFileSources[randomIndex];

        await this.play(soundFileSrc, volume, loop);
    }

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