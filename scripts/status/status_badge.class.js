/**
 * @fileoverview Defines a canvas status badge that combines a background
 * rounded rectangle, an image, and a right-aligned current-value text. It is
 * the base for cooldown badges that add a progress border.
 */

/**
 * Draws a compact status badge with a translucent rounded background, a
 * configured image, and a white current-value number.
 */
class StatusBadge extends StatusElementBase {
    imageHeight;
    imageWidth;

    backgroundColor = "black";
    backgroundAlpha = 0.5;

    #badgeImage = new Image();

        /**
         * Initializes the badge geometry and value, stores image dimensions, and
         * assigns the image source to a private Image object.
         * @param {string} badgeImgSrc - URL or path for the badge image.
         * @param {number} imageHeight - Drawn image height in canvas pixels.
         * @param {number} imageWidth - Drawn image width in canvas pixels.
         * @param {number|string} currentValue - Value to display in the badge.
         * @param {number} positionX - Badge top-left X coordinate.
         * @param {number} positionY - Badge top-left Y coordinate.
         * @param {number} badgeWidth - Badge background width.
         * @param {number} badgeHeight - Badge background height.
         */
        constructor(badgeImgSrc, imageHeight, imageWidth, currentValue, positionX, positionY, badgeWidth, badgeHeight) {
        super(badgeHeight, badgeWidth, positionX, positionY, currentValue);

        this.imageHeight = imageHeight;
        this.imageWidth = imageWidth;
        this.#badgeImage.src = badgeImgSrc;
    }

        /**
         * Draws the badge background, image, and current value in that order.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        draw(context) {
        this.drawBackground(context);
        this.drawBadgeImg(context);
        this.drawCurrentValue(context);
    }

        /**
         * Saves the context's existing global alpha, draws a translucent rounded
         * rectangle using the configured background color, then restores alpha.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        drawBackground(context) {
        const currentGlobalAlpha = context.globalAlpha;

        context.globalAlpha = this.backgroundAlpha;
        context.fillStyle = this.backgroundColor;
        context.beginPath();
        context.roundRect(this.positionX, this.positionY, this.width, this.height, this.radius);
        context.fill();

        context.globalAlpha = currentGlobalAlpha;
    }

        /**
         * Draws the private badge Image at the badge position with configured
         * image dimensions.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        drawBadgeImg(context) {
        context.drawImage(this.#badgeImage, this.positionX, this.positionY, this.imageWidth, this.imageHeight);
    }

        /**
         * Draws the current value in white, using the base font and right
         * alignment, positioned beside the badge's right edge and image midpoint.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        drawCurrentValue(context) {
        context.fillStyle = "white";
        context.font = this.getFont();
        context.textAlign = "right";
        context.fillText(this.currentValue, this.positionX + this.width - this.cooldownBorderWidth, this.positionY + this.imageHeight / 2);
    }
}