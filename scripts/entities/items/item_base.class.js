/**
 * @fileoverview Defines collectible item behavior with image rendering, hitbox updates, and periodic four-phase wobbling.
 */

/**
 * A single-image pickup that periodically shifts position in a four-phase wobble.
 */

class ItemBase extends SingleImageEntity {
    wobbleDistanceX = 1;
    wobbleDistanceY = 1;
    wobbleTimeElapsed = 0;
    wobbleEveryMilliseconds = 500;
    phase = 0;

        /**
         * Initializes the pickup image, dimensions, and base entity position.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         * @param {string} imagePath - URL of the image to load.
         * @param {number} width - Display width in pixels.
         * @param {number} height - Display height in pixels.
         */
        constructor(positionX, positionY, imagePath, width, height) {
        super(positionX, positionY, imagePath, width, height);
    }

        /**
         * Advances wobble elapsed time, recalculates hitbox, and performs a wobble when the interval expires.
         * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
         * @returns {void} No return value.
         */
        update(elapsedMilliseconds) {
        super.update();

        this.wobbleTimeElapsed += elapsedMilliseconds;
        if (this.wobbleTimeElapsed >= this.wobbleEveryMilliseconds) {
            this.wobbleTimeElapsed -= this.wobbleEveryMilliseconds;
            this.wobble();
        }
    }

        /**
         * Moves one pixel diagonally through four phases, then advances the phase cyclically.
         * @returns {void} No return value.
         */
        wobble() {
        switch (this.phase) {
            case 0:
                this.positionX += this.wobbleDistanceX; this.positionY -= this.wobbleDistanceY;
                break;
            case 1:
                this.positionX += this.wobbleDistanceX; this.positionY += this.wobbleDistanceY;
                break;
            case 2:
                this.positionX -= this.wobbleDistanceX; this.positionY += this.wobbleDistanceY;
                break;
            case 3:
                this.positionX -= this.wobbleDistanceX; this.positionY -= this.wobbleDistanceY;
                break;
        }
        this.phase = (this.phase + 1) % 4;
    }
}
