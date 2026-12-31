/**
 * @fileoverview Defines a single-image background entity with a configurable
 * parallax movement factor.
 */

/**
 * A single-image background entity whose horizontal movement can be reduced
 * relative to the camera to create a depth illusion.
 */
class BackgroundObject extends SingleImageEntity {
    /**
     * Camera movement multiplier used to calculate this object's horizontal
     * parallax position.
     */
    parallaxFactor = 1;

    /**
     * Loads the background image, stores dimensions, and assigns its parallax factor.
     * @param {number} positionX - Initial horizontal world coordinate.
     * @param {number} positionY - Initial vertical world coordinate.
     * @param {string} imagePath - URL of the image to load.
     * @param {number} width - Display width in pixels.
     * @param {number} height - Display height in pixels.
     * @param {number} [parallaxFactor=1] - Camera movement multiplier. Zero keeps
     * the object stationary, while one moves it at normal world speed.
     */
    constructor(positionX, positionY, imagePath, width, height, parallaxFactor = 1) {
        super(positionX, positionY, imagePath, width, height);
        this.parallaxFactor = parallaxFactor;
    }
}