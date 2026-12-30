/**
 * @fileoverview Centralizes persistent sound settings and volume lookup for the
 * Dark World game. It owns the mute flag, category volumes, local-storage keys,
 * and conversion from animation types to the volume category used by sound
 * playback.
 */

/**
 * Stores runtime audio configuration and persists it through browser local
 * storage. All members are static because the game uses one shared configuration.
 */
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

        /**
        * Selects the volume category associated with an animation sound.
        * Walking and running use footsteps volume, hurt and dead use speech
        * volume, and every other animation type uses effects volume.
        * @param {number} animationType - One of the ANIMATION_TYPES numeric values.
        * @returns {number} The configured volume between zero and one.
        */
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

        /**
        * Loads saved audio settings from local storage and replaces each runtime
        * value with its saved value. Missing entries restore the built-in defaults.
        * @returns {void}
        * @sideeffect Updates Config's static mute and volume fields.
        */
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

        /**
        * Serializes the current mute flag and volume fields into local storage.
        * The speech volume is stored under the voice-volume key for compatibility.
        * @returns {void}
        * @sideeffect Writes five entries to browser localStorage.
        */
        static saveInLocalStorage() {
        localStorage.setItem(this.isMutedKey, this.isMuted);
        localStorage.setItem(this.effectsVolumeKey, this.effectsVolume);
        localStorage.setItem(this.footstepsVolumeKey, this.footstepsVolume);
        localStorage.setItem(this.voiceVolumeKey, this.speechVolume);
        localStorage.setItem(this.musicVolumeKey, this.musicVolume);
    }

        /**
        * Reads and JSON-decodes one local-storage entry.
        * @param {string} key - The local-storage key to read.
        * @returns {boolean|number|null} The decoded stored value, or null when the
        * key is absent or its stored JSON is null.
        * @throws {SyntaxError} If the stored text is not valid JSON.
        */
        static loadItemFromLocalStorage(key) {
        return JSON.parse(localStorage.getItem(key));
    }
}