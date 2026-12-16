class StartFrameAnimationAudioPlayer extends AnimationAudioPlayer {
    startFrame;

    constructor(soundFilesSources, random, startFrame) {
        super(soundFilesSources, random);
        this.startFrame = startFrame;
    }

    async play(currentAnimationFrame, animationType) {
        if (currentAnimationFrame == this.startFrame) {
            if (this.currentlyPlayingAudio == null || this.currentlyPlayingAudio.paused) {
                await super.play(animationType);
            }
        }
    }
}