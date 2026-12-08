class SpriteSheetAnimation {
    type;
    spriteSheet = new Image();
    framesCount = 0;
    anchorX = 0;
    isCancelable;
    timeout;

    animationInterval;
    currentFrame = 0;

    isRunning = false;
    hasFinished = false;

    constructor(animationType, spriteSheetImgSrc, framesCount, anchorX, isCancelable = true, timeout = 150) {
        this.type = animationType;
        this.spriteSheet.src = spriteSheetImgSrc;
        this.framesCount = framesCount;
        this.anchorX = anchorX;
        this.isCancelable = isCancelable;
        this.timeout = timeout;
    }

    start() {
        if (this.animationInterval == null ||
            (this.animationInterval != null && this.isCancelable)) {
            this.currentFrame = 0;
            this.animationInterval = setInterval(() => {
                this.currentFrame++;
                if (this.checkReachedLastFrame()) {
                    this.currentFrame = 0;
                }
            }, this.timeout);

            this.isRunning = true;
        }
    }

    stop() {
        clearInterval(this.animationInterval);
        this.hasFinished = true;
        this.isRunning = false;
    }

    checkReachedLastFrame() {
        return this.currentFrame === this.framesCount;
    }

    getFrameWidth(){
        return this.spriteSheet.width / this.framesCount;
    }

    getFrameHeight(){
        return this.spriteSheet.height;
    }

    calculateCurrentFrameX(){
        return this.currentFrame * this.getFrameWidth();
    }
}