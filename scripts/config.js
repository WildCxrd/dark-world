class Config {
    static effectsVolume = 0.5;
    static footstepsVolume = 0.5;
    static speechVolume = 0.5;
    static musicVolume = 0.5;

    static getVolumeForAnimationSound(animationType) {
        switch (animationType) {
            case ANIMATION_TYPES.WALK:
                return this.footstepsVolume;
            case ANIMATION_TYPES.RUN:
                return this.footstepsVolume;
            case ANIMATION_TYPES.HURT:
                return this.speechVolume;
            case ANIMATION_TYPES.DEAD:
                return this.speechVolume;
            default:
                return this.effectsVolume;
        }
    }
}