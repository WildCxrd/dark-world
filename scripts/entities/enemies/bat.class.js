/**
 * @fileoverview Defines the flying bat enemy, which continuously walks left and uses sleeping/flying sprite animations.
 */

/**
 * Flying bat enemy that continuously moves left and uses sleeping/flying animations.
 */

class Bat extends EnemyBase {
        /**
         * Creates a 10-health bat, hides its health bar, and adds sleeping/flying animations.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         * @param {number} entityHeight - Entity height used for hitbox geometry.
         * @param {number} entityWidth - Entity width used for hitbox geometry.
         * @param {string} name - Entity display name.
         */
        constructor(positionX, positionY, entityHeight, entityWidth, name = "Bat") {
        const stats = new Stats(10, 5, 0, 10, 100, 0);
        super(name, positionX, positionY, entityHeight, entityWidth, stats);
        this.healthBar = null;

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/enemies/Bat/Vampire/BatVampire_Sleeping.png", 1, 0),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/enemies/Bat/Vampire/BatVampire_Flying.png", 4, 0, true, 500));
    }

        /**
         * Updates the bat and continuously starts a leftward walking movement.
         * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
         * @returns {void} No return value.
         */
        update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);

        this.walkLeft(elapsedMilliseconds);
    }
}
