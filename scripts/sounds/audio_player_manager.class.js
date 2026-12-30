/**
 * @fileoverview Defines the game's global audio-player registry. The manager
 * receives each AudioPlayer instance and applies the global mute state to every
 * currently active HTML Audio element when mute is toggled.
 */

/**
 * Maintains the registered AudioPlayer instances and coordinates global mute
 * changes across their active audio objects.
 */
class AudioPlayerManager {
    static #audioPlayers = [];

        /**
         * Adds an AudioPlayer instance to the private registry. Other object types
         * are ignored.
         * @param {AudioPlayer} audioPlayer - Player instance to register.
         * @returns {void}
         */
        static register(audioPlayer) {
        if (audioPlayer instanceof (AudioPlayer)) {
            this.#audioPlayers.push(audioPlayer);
        }
    }

        /**
         * Applies the current Config.isMuted state to every registered player's
         * active audio. Muted players receive zero volume; unmuted players restore
         * the volume captured when their audio was created.
         * @returns {void}
         */
        static toggleMute() {
        this.#audioPlayers.forEach(audioPlayer => {
            if (audioPlayer.currentlyPlayingAudio != null) {
                audioPlayer.currentlyPlayingAudio.volume = Config.isMuted ? 0 : audioPlayer.initialVolume;
            }
        });
    }
}