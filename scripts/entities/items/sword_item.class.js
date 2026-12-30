/**
 * @fileoverview Defines the sword pickup, loading its image and supplying an attack bonus value to collection logic.
 */

/**
 * Sword pickup that grants an attack bonus when collected.
 */

class SwordItem extends ItemBase {
    ATTACK_VALUE = 5;

        /**
         * Loads the sword image at the supplied position with an 18-pixel square display size.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         */
        constructor(positionX, positionY) {
        super(positionX, positionY, "assets/img/items/sword.png", 18, 18);
    }
}
