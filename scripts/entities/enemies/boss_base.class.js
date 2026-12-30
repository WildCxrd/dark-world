/**
 * @fileoverview Defines boss-specific health-bar presentation, large aggro range, and intro-animation state hooks.
 */

/**
 * Boss enemy base with a labeled wide health bar and intro-animation state.
 */

class BossBase extends EnemyBase {
    introAnimationHasStarted = false;
    introAnimationHasEnded = false;

    aggroRange = 2000;

        /**
         * Creates the enemy and a wide bordered, labeled health bar with a 2000-pixel aggro range.
         * @param {string} name - Entity display name.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         * @param {number} height - Display height in pixels.
         * @param {number} width - Display width in pixels.
         * @param {Stats} stats - Combat and movement attributes.
         * @param {SpriteSheetEntity} targetEntity - Entity this enemy targets.
         */
        constructor(name, positionX, positionY, height, width, stats, targetEntity) {
        super(name, positionX, positionY, height, width, stats, targetEntity);

        this.healthBar = new StatusBar(this.stats.maxHealth, 10, width, this.positionX, this.positionY, "darkRed", name);
        this.healthBar.borderColor = "silver";
        this.healthBar.frameBorder = 4;
        this.healthBar.labelTextAlign = "center";
    }

        /**
         * Placeholder hook for subclass-specific boss introduction behavior.
         * @returns {void} No return value.
         */
        playIntroAnimation() {

    }
}
