/**
 * @fileoverview Defines the base two-dimensional position and pixel-distance movement helpers used by game entities.
 */

/**
 * Base for entities with mutable world coordinates.
 */
class MovableObject {
    positionX = 0;
    positionY = 0;

        /**
         * Initializes the entity at the supplied world coordinates.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         */
        constructor(positionX, positionY) {
        this.positionX = positionX;
        this.positionY = positionY;
    }

        /**
         * Subtracts a pixel distance from the horizontal position.
         * @param {number} value - Signed pixel distance to apply.
         * @returns {void} No return value.
         */
        moveLeft(value) {
        this.positionX -= value;
    }

        /**
         * Adds a pixel distance to the horizontal position.
         * @param {number} value - Signed pixel distance to apply.
         * @returns {void} No return value.
         */
        moveRight(value) {
        this.positionX += value;
    }

        /**
         * Subtracts a pixel distance from the vertical position.
         * @param {number} value - Signed pixel distance to apply.
         * @returns {void} No return value.
         */
        moveUp(value) {
        this.positionY -= value;
    }

        /**
         * Adds a pixel distance to the vertical position.
         * @param {number} value - Signed pixel distance to apply.
         * @returns {void} No return value.
         */
        moveDown(value) {
        this.positionY += value;
    }

        /**
         * Adds a signed pixel distance to the horizontal position.
         * @param {number} value - Signed pixel distance to apply.
         * @returns {void} No return value.
         */
        moveX(value) {
        this.positionX += value;
    }

        /**
         * Subtracts a signed pixel distance from the vertical position.
         * @param {number} value - Signed pixel distance to apply.
         * @returns {void} No return value.
         */
        moveY(value) {
        this.positionY -= value;
    }

        /**
         * Converts speed in pixels per second and elapsed milliseconds into a distance.
         * @param {number} movePixelsPerSecond - Movement speed in pixels per second.
         * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
         * @returns {number} Distance in pixels for the elapsed time at the supplied speed.
         */
        calcaulateDistanceInPixels(movePixelsPerSecond, elapsedMilliseconds) {
        return movePixelsPerSecond * elapsedMilliseconds / 1000;
    }
}
