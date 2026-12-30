/**
 * @fileoverview Defines the helmet pickup, loading its image and supplying a defense bonus value to collection logic.
 */

/**
 * Helmet pickup that grants a defense bonus when collected.
 */

class HelmetItem extends ItemBase {
    DEFENSE_VALUE = 5;

        /**
         * Loads the helmet image at the supplied position with an 18-pixel square display size.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         */
        constructor(positionX, positionY) {
        super(positionX, positionY, "assets/img/items/helmet.png", 18, 18);
    }
}
