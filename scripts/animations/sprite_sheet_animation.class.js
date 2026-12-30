/**
 * @fileoverview Defines the frame-sequencing controller for sprite-sheet
 * animations. It owns frame timing, looping/non-looping completion, animation
 * audio, hit-frame ranges, callbacks, and frame coordinate calculation.
 */

/**
 * Controls one sprite-sheet animation, including frame timing, looping,
 * completion, optional audio, hit-frame checks, and effect callbacks.
 */
class SpriteSheetAnimation {
    type;
    spriteSheet = new Image();
    framesCount = 0;
    anchorX = 0;
    loop;
    duration;
    audioPlayer;
    hitFramesRange;

    callbackFunction; // only for effects, like sound or particles
    executeCallbackFunctionStartFrame; // only for effects, like sound or particles

    currentFrame = 0;
    frameDuration = 0;

    lastPlayedSoundFileSrc = "";

    isRunning = false;
    hasFinished = false;

        /**
        * Creates an animation, loads its sprite sheet, stores timing/audio/hit
        * configuration, and calculates per-frame duration.
        * @param {number} animationType - ANIMATION_TYPES value identifying the animation.
        * @param {string} spriteSheetImgSrc - Sprite-sheet image URL.
        * @param {number} framesCount - Number of horizontal frames.
        * @param {number} anchorX - Horizontal anchor offset used by entities.
        * @param {boolean} loop - Whether completion wraps to frame zero.
        * @param {number} duration - Total animation duration in milliseconds.
        * @param {AnimationAudioPlayer|null} audioPlayer - Optional frame-timed audio.
        * @param {GenericRange|null} hitFramesRange - Inclusive attack-hit frame range.
        * @param {Function|null} callbackFunction - Optional effect callback.
        * @param {number} executeCallbackFunctionStartFrame - Frame that invokes callback.
        * @sideeffect Loads spriteSheetImgSrc into a new Image.
        */
        constructor(animationType, spriteSheetImgSrc, framesCount, anchorX,
        loop = false, duration = 1000,
        audioPlayer = null,
        hitFramesRange = null,
        callbackFunction = null, executeCallbackFunctionStartFrame = 0) {
        this.type = animationType;
        this.spriteSheet.src = spriteSheetImgSrc;
        this.framesCount = framesCount;
        this.anchorX = anchorX;
        this.loop = loop;
        this.duration = duration;
        this.audioPlayer = audioPlayer;
        this.hitFramesRange = hitFramesRange;
        this.callbackFunction = callbackFunction;
        this.executeCallbackFunctionStartFrame = executeCallbackFunctionStartFrame;

        this.frameDuration = this.duration / this.framesCount;
    }

        /**
        * Resets frame/timing/completion state, marks running, and awaits initial
        * frame audio when the player supports start-frame playback.
        * @returns {Promise<void>} Resolves after initial audio playback completes.
        * @sideeffect Resets currentFrame/elapsedInAnimation/hasFinished/isRunning
        * and may play audio.
        */
        async start() {
        this.currentFrame = 0;
        this.elapsedInAnimation = 0;
        this.hasFinished = false;
        this.isRunning = true;

        if (this.audioPlayer != null && this.audioPlayer instanceof (StartFrameAnimationAudioPlayer)) {
            await this.audioPlayer.play(this.currentFrame, this.type);
        }
    }

        /**
        * Stops frame advancement without resetting the current frame.
        * @returns {void}
        * @sideeffect Sets isRunning false.
        */
        stop() {
        this.isRunning = false;
    }

        /**
        * Adds elapsed time, advances one or more frames while frameDuration
        * thresholds are crossed, and awaits frame audio before each advance.
        * Inactive or finished animations do nothing.
        * @param {number} elapsedMilliseconds - Elapsed frame time.
        * @returns {Promise<void>} Resolves after all crossed frames are processed.
        * @sideeffect Mutates elapsedInAnimation/currentFrame and may play audio.
        */
        async update(elapsedMilliseconds) {
        if (!this.isRunning || this.hasFinished)
            return;

        this.elapsedInAnimation += elapsedMilliseconds;

        
        while (this.elapsedInAnimation >= this.frameDuration) {
            this.elapsedInAnimation -= this.frameDuration;

            if (this.audioPlayer != null) {
                await this.audioPlayer.play(this.currentFrame, this.type);
            }
            this.advanceFrame();
        }
    }

        /**
        * Stops optional animation audio and resets its current time to zero.
        * @returns {void}
        * @sideeffect Stops audioPlayer and sets currentTime 0.
        */
        stopAudioPlayer() {
        if (this.audioPlayer != null) {
            this.audioPlayer.stop();
            this.audioPlayer.currentTime = 0;
        }
    }

        /**
        * Advances to the next frame, invokes a callback at its configured start
        * frame, and either wraps for looping or stops/marks finished at the last frame.
        * @returns {void}
        * @sideeffect Mutates currentFrame and may invoke callback, stop animation,
        * set hasFinished, or wrap frame.
        */
        advanceFrame() {
        this.currentFrame++;

        if (this.callbackFunction != null && this.currentFrame == this.executeCallbackFunctionStartFrame) {
            this.callbackFunction();
        }

        if (this.checkHasReachedLastFrame()) {
            if (this.loop) {
                this.currentFrame = 0;
            } else {
                this.currentFrame--;
                this.stop();
                this.hasFinished = true;
            }
        }
    }

        /**
        * Checks whether the current frame lies inside the inclusive hit range.
        * @returns {boolean} True when a hit range exists and currentFrame is inside it.
        */
        checkIsInHitFrames() {
        return this.hitFramesRange != null &&
            this.currentFrame >= this.hitFramesRange.from &&
            this.currentFrame <= this.hitFramesRange.to;
    }

        /**
        * Checks whether currentFrame equals the frame count sentinel.
        * @returns {boolean} True when the animation has advanced beyond the last index.
        */
        checkHasReachedLastFrame() {
        return this.currentFrame === this.framesCount;
    }

        /**
        * Calculates one horizontal frame width from sprite-sheet width/frame count.
        * @returns {number} Width of a single frame in pixels.
        */
        getFrameWidth() {
        return this.spriteSheet.width / this.framesCount;
    }

        /**
        * Returns the sprite-sheet image height, which is one frame's height.
        * @returns {number} Height of one frame in pixels.
        */
        getFrameHeight() {
        return this.spriteSheet.height;
    }

        /**
        * Calculates the source x-coordinate of the current frame.
        * @returns {number} Current frame index multiplied by frame width.
        */
        calculateCurrentFrameX() {
        return this.currentFrame * this.getFrameWidth();
    }
}