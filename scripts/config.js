class Config {
    static isMuted = false;
    static effectsVolume = 0.2;
    static footstepsVolume = 0.1;
    static speechVolume = 0.2;
    static musicVolume = 0.1;

    static isMutedKey = "dw_config_isMuted";
    static effectsVolumeKey = "dw_config_effectsVolume";
    static footstepsVolumeKey = "dw_config_footstepsVolume";
    static voiceVolumeKey = "dw_config_voiceVolume";
    static musicVolumeKey = "dw_config_musicVolume";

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

    static loadFromLocalStorage() {
        const isMuted = this.loadItemFromLocalStorage(this.isMutedKey);
        const effectsVolume = this.loadItemFromLocalStorage(this.effectsVolumeKey);
        const footstepsVolume = this.loadItemFromLocalStorage(this.footstepsVolumeKey);
        const voiceVolume = this.loadItemFromLocalStorage(this.voiceVolumeKey);
        const musicVolume = this.loadItemFromLocalStorage(this.musicVolumeKey);

        this.isMuted = isMuted == null ? false : isMuted;
        this.effectsVolume = effectsVolume == null ? 0.2 : effectsVolume;
        this.footstepsVolume = footstepsVolume == null ? 0.1 : footstepsVolume;
        this.speechVolume = voiceVolume == null ? 0.2 : voiceVolume;
        this.musicVolume = musicVolume == null ? 0.1 : musicVolume;
    }

    static saveInLocalStorage() {
        localStorage.setItem(this.isMutedKey, this.isMuted);
        localStorage.setItem(this.effectsVolumeKey, this.effectsVolume);
        localStorage.setItem(this.footstepsVolumeKey, this.footstepsVolume);
        localStorage.setItem(this.voiceVolumeKey, this.speechVolume);
        localStorage.setItem(this.musicVolumeKey, this.musicVolume);
    }

    static loadItemFromLocalStorage(key) {
        return JSON.parse(localStorage.getItem(key));
    }
}