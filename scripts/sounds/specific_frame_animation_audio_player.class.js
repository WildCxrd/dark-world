/**
 * @fileoverview Defines an animation sound trigger that fires on every
 * configured frame interval. It is used when a recurring animation frame,
 * such as a footstep cadence, should produce sound.
 */

/**
 * Extends AnimationAudioPlayer with a frame interval. Playback occurs only when
 * the current animation frame is nonzero and evenly divisible by that interval.
 */
class SpecificFrameAnimationAudioPlayer extends AnimationAudioPlayer {
    frame;

        /**
         * Configures the source-selection behavior and the frame interval.
         * @param {string[]} soundFilesSources - Audio source URLs available to this animation.
         * @param {boolean} random - Whether source selection should be random.
         * @param {number} frame - Positive frame interval at which playback is allowed.
         */
        constructor(soundFilesSources, random, frame) {
        super(soundFilesSources, random);
        this.frame = frame;
    }

        /**
         * Checks the current frame against the configured interval and delegates
         * to the base animation player on matching nonzero frames.
         * @param {number} currentAnimationFrame - Current animation frame number.
         * @param {string} animationType - Animation identifier used to look up volume.
         * @returns {Promise<void>} Resolves after the delegated playback finishes,
         * or immediately when the frame is not a matching interval.
         */
        async play(currentAnimationFrame, animationType) {
        if (currentAnimationFrame != 0 && currentAnimationFrame % this.frame == 0) {
            await super.play(animationType);
        }
    }
}