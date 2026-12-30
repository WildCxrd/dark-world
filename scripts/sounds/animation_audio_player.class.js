/**
 * @fileoverview Defines the base player used for animation-triggered sounds.
 * It chooses a source from a configured list, obtains the animation-specific
 * volume, and delegates playback to AudioPlayer without looping.
 */

/**
 * Plays configured sounds when animation frames request audio. The source
 * selection can be random or sequential, and the player uses the animation
 * type to look up the correct configured volume.
 */
class AnimationAudioPlayer extends AudioPlayer {
    soundFilesSources = [];
    random;

        /**
         * Initializes the configured source list and selection mode, then
         * registers this player through AudioPlayer's constructor.
         * @param {string[]} soundFilesSources - Audio source URLs available to this animation.
         * @param {boolean} [random=true] - Whether to choose sources randomly instead of sequentially.
         */
        constructor(soundFilesSources, random = true) {
        super();
        this.soundFilesSources = soundFilesSources;
        this.random = random;
    }

        /**
         * Chooses a source from the configured list and starts one non-looping
         * playback. Random mode selects an arbitrary index. Sequential mode uses
         * the last-played source as its starting point and otherwise starts with
         * the first source. The current last-index guard uses
         * lastSoundIndex > soundFilesSources.length - 1, which cannot catch a
         * valid last index; that index therefore selects undefined rather than
         * wrapping to the first source. The configured animation volume is
         * obtained through Config.getVolumeForAnimationSound. No playback occurs
         * for an empty list.
         * @param {string} animationType - Animation identifier used to look up volume.
         * @returns {Promise<void>} Resolves after the source-selection operation;
         * the delegated AudioPlayer.play call is not awaited.
         */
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