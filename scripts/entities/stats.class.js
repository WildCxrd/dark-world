/**
 * @fileoverview Stores combat and movement attributes and initializes current health to the configured maximum.
 */

/**
 * Combat and movement attributes for an entity.
 */

class Stats {
    currentHealth;
    maxHealth
    attack;
    defense;
    meleeAttackRange;
    walkSpeedInPixelsPerSecond;
    jumpSpeedInPixelsPerSecond;
    runSpeedInPixelsPerSecond;

        /**
         * Stores all attributes and sets current health to the configured maximum; run speed defaults to twice walk speed.
         * @param {number} maxHealth - Maximum health and initial current health.
         * @param {number} attack - Attack stat.
         * @param {number} defense - Defense stat.
         * @param {number} meleeAttackRange - Melee reach in pixels.
         * @param {number} walkSpeedInPixelsPerSecond - Walking speed in pixels per second.
         * @param {number} jumpSpeedInPixelsPerSecond - Initial jump speed in pixels per second.
         * @param {number} runSpeedInPixelsPerSecond - Running speed in pixels per second.
         */
        constructor(maxHealth, attack, defense, meleeAttackRange, walkSpeedInPixelsPerSecond, jumpSpeedInPixelsPerSecond, runSpeedInPixelsPerSecond = walkSpeedInPixelsPerSecond * 2) {
        this.maxHealth = maxHealth;
        this.currentHealth = this.maxHealth;
        this.attack = attack;
        this.defense = defense;
        this.meleeAttackRange = meleeAttackRange;
        this.walkSpeedInPixelsPerSecond = walkSpeedInPixelsPerSecond;
        this.jumpSpeedInPixelsPerSecond = jumpSpeedInPixelsPerSecond;
        this.runSpeedInPixelsPerSecond = runSpeedInPixelsPerSecond;
    }
}
