/**
 * @fileoverview Defines the heart pickup, loading its image and supplying a health bonus value to collection logic.
 */

/**
 * Heart pickup that grants a health bonus when collected.
 */
class HeartItem extends ItemBase {
    HEALTH_VALUE = 75;

    /**
     * Loads the heart image at the supplied position with an 18-pixel square display size.
     * @param {number} positionX - Initial horizontal world coordinate.
     * @param {number} positionY - Initial vertical world coordinate.
     */
    constructor(positionX, positionY) {
        super(positionX, positionY, "assets/img/items/heart.png", 18, 18);
    }
}
