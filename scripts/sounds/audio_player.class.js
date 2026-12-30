/**
 * @fileoverview Defines the game's single-sound audio wrapper. It creates HTML
 * Audio objects, applies mute and volume state, tracks the current and most
 * recently played source, supports random-source selection, and optionally
 * fades a playing sound to silence before stopping it.
 */

/**
 * Plays one sound source at a time and registers itself with
 * AudioPlayerManager so global mute changes can update its active audio.
 */
class AudioPlayer {
    currentlyPlayingAudio;
    lastPlayedSoundFileSrc = "";
    initialVolume;

    fadeOutIntervall;
    fadeOutIntervallTimeout = 200;
    fadeOutVolumePerIntervall = 0.025;

        /**
         * Registers this player with the global AudioPlayerManager.
         */
        constructor() {
        AudioPlayerManager.register(this);
    }

        /**
         * Selects a source by evenly mapping a random integer to the source array,
         * then delegates playback to {@link AudioPlayer#play}.
         * @param {string[]} soundFileSources - Ordered audio source URLs to choose from.
         * @param {number} volume - Initial volume from 0 to 1.
         * @param {number} [maxRandomNumber=100] - Exclusive upper bound for the random integer.
         * @param {boolean} [loop=true] - Whether the selected audio should loop.
         * @returns {Promise<void>} Resolves after the delegated play operation finishes.
         */
        async playRandom(soundFileSources, volume, maxRandomNumber = 100, loop = true) {
        const randomNumber = Math.floor(Math.random() * maxRandomNumber);
        const randomIndex = Math.floor(randomNumber * soundFileSources.length / maxRandomNumber);
        const soundFileSrc = soundFileSources[randomIndex];

        await this.play(soundFileSrc, volume, loop);
    }

        /**
         * Replaces the current audio object with a new HTML Audio element, sets
         * its volume according to the global mute state, sets looping, and starts
         * playback. A successful play updates the last-played source; playback
         * failures are swallowed so game logic can continue.
         * @param {string} soundFileSrc - URL or path of the audio source.
         * @param {number} volume - Desired volume from 0 to 1 before global mute.
         * @param {boolean} [loop=true] - Whether playback should loop.
         * @returns {Promise<void>} Resolves after playback starts or fails silently.
         */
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

        /**
         * Stops the current audio immediately, or starts a timer that lowers its
         * volume in steps until zero and then pauses and resets it. A fade-out
         * leaves the current audio object in place and clears its interval when
         * silence is reached.
         * @param {boolean} [fadeOut=false] - Whether to fade before stopping.
         * @returns {void}
         */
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