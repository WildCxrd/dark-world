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
    elapsedMillisecondsInAnimation = 0;

    lastPlayedSoundFileSrc = "";

    isRunning = false;
    hasFinished = false;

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
    }

    async start() {
        this.currentFrame = 0;
        this.elapsedInAnimation = 0;
        this.hasFinished = false;
        this.isRunning = true;

        if (this.audioPlayer != null && this.audioPlayer instanceof(StartFrameAnimationAudioPlayer)) {
            await this.audioPlayer.play(this.currentFrame, this.type);
        }
    }

    stop() {
        this.stopAudioPlayer();
        this.isRunning = false;
    }

    async update(elapsedMilliseconds) {
        if (!this.isRunning || this.hasFinished)
            return;

        this.elapsedInAnimation += elapsedMilliseconds;

        const frameDuration = this.duration / this.framesCount;
        while (this.elapsedInAnimation >= frameDuration) {
            this.elapsedInAnimation -= frameDuration;

            if (this.audioPlayer != null) {
                await this.audioPlayer.play(this.currentFrame, this.type);
            }
            this.advanceFrame();
        }
    }

    stopAudioPlayer() {
        if (this.audioPlayer != null) {
            this.audioPlayer.stop();
            this.audioPlayer.currentTime = 0;
        }
    }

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

    checkIsInHitFrames() {
        return this.hitFramesRange != null &&
            this.currentFrame >= this.hitFramesRange.from &&
            this.currentFrame <= this.hitFramesRange.to;
    }

    checkHasReachedLastFrame() {
        return this.currentFrame === this.framesCount;
    }

    getFrameWidth() {
        return this.spriteSheet.width / this.framesCount;
    }

    getFrameHeight() {
        return this.spriteSheet.height;
    }

    calculateCurrentFrameX() {
        return this.currentFrame * this.getFrameWidth();
    }
}