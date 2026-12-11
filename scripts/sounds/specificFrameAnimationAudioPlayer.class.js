class SpecificFrameAnimationAudioPlayer extends AnimationAudioPlayer {
    frame;

    constructor(soundFilesSources, random, frame) {
        super(soundFilesSources, random);
        this.frame = frame;
    }

    async play(currentAnimationFrame, animationType) {
        if (currentAnimationFrame % this.frame == 0) {
            await super.play(animationType);
        }
    }
}