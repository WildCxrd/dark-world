/**
 * @fileoverview Defines an animation sound trigger that fires when an animation
 * reaches a configured starting frame. It prevents overlapping replay at that
 * frame by requiring the current audio to be absent or paused.
 */

/**
 * Extends AnimationAudioPlayer with a target start frame. Playback is allowed
 * only on that exact frame and only when no audio is currently playing.
 */
class StartFrameAnimationAudioPlayer extends AnimationAudioPlayer {
    startFrame;

        /**
         * Configures the source-selection behavior and target animation frame.
         * @param {string[]} soundFilesSources - Audio source URLs available to this animation.
         * @param {boolean} random - Whether source selection should be random.
         * @param {number} startFrame - Exact animation frame on which playback may start.
         */
        constructor(soundFilesSources, random, startFrame) {
        super(soundFilesSources, random);
        this.startFrame = startFrame;
    }

        /**
         * On the exact configured start frame, delegates to the base animation
         * player only if the current audio is absent or paused. A currently
         * playing audio blocks replay until it pauses or ends.
         * @param {number} currentAnimationFrame - Current animation frame number.
         * @param {string} animationType - Animation identifier used to look up volume.
         * @returns {Promise<void>} Resolves after delegated playback, or immediately
         * when the frame or playback-state guard rejects the request.
         */
        async play(currentAnimationFrame, animationType) {
        if (currentAnimationFrame == this.startFrame) {
            if (this.currentlyPlayingAudio == null || this.currentlyPlayingAudio.paused) {
                await super.play(animationType);
            }
        }
    }
}