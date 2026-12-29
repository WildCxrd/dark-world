class AudioPlayerManager {
    static #audioPlayers = [];

    static register(audioPlayer) {
        if (audioPlayer instanceof (AudioPlayer)) {
            this.#audioPlayers.push(audioPlayer);
        }
    }

    static toggleMute() {
        this.#audioPlayers.forEach(audioPlayer => {
            if (audioPlayer.currentlyPlayingAudio != null) {
                audioPlayer.currentlyPlayingAudio.volume = Config.isMuted ? 0 : audioPlayer.initialVolume;
            }
        });
    }
}