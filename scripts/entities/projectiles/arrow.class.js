/**
 * @fileoverview Defines the archer arrow projectile with its image, dimensions, speed, damage, direction, and debug setting.
 */

/**
 * Arrow projectile with fixed image, dimensions, speed, damage, and direction.
 */

class Arrow extends ProjectileBase {
    DAMAGE = 5;

        /**
         * Creates an arrow at the supplied position and direction, using the configured 40-pixel image and 300-pixel speed.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         * @param {string} direction - Horizontal direction constant.
         * @param {boolean} showDebugBoxes - Whether debug bounds are drawn.
         */
        constructor(positionX, positionY, direction, showDebugBoxes = false) {
        super(positionX, positionY, "assets/img/enemies/Skeleton_Archer/Arrow.png", 40, 40, 40, 10, 300, direction, showDebugBoxes);
    }
}
