class SpriteSheetAnimation {
    type;
    spriteSheet = new Image();
    framesCount = 0;
    anchorX = 0;
    loop;
    timeout;

    animationInterval;
    currentFrame = 0;

    isRunning = false;
    hasFinished = false;

    constructor(animationType, spriteSheetImgSrc, framesCount, anchorX, loop = false, timeout = 150) {
        this.type = animationType;
        this.spriteSheet.src = spriteSheetImgSrc;
        this.framesCount = framesCount;
        this.anchorX = anchorX;
        this.loop = loop;
        this.timeout = timeout;
    }

    start() {
        if (!this.isRunning) {
            this.currentFrame = 0;
            this.hasFinished = false;

            this.animationInterval = setInterval(() => {
                this.currentFrame++;
                if (this.checkHasReachedLastFrame()) {
                    if (this.loop) {
                        this.currentFrame = 0;
                    } else {
                        this.currentFrame--;
                        this.stop();
                        this.hasFinished = true;
                    }
                }
            }, this.timeout);

            this.isRunning = true;
        }
    }

    stop() {
        clearInterval(this.animationInterval);
        this.isRunning = false;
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