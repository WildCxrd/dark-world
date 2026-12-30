/**
 * @fileoverview Defines a status badge that adds a dashed cooldown-progress
 * border around the badge image. The border reveals clockwise as cooldown
 * remaining value decreases, while the inherited badge keeps its value text.
 */

/**
 * Extends StatusBadge with a cooldown timer and a rounded dashed frame whose
 * revealed length represents elapsed cooldown progress.
 */
class CooldownStatusBadge extends StatusBadge {
    cooldownBorderWidth = 1;
    cooldownBorderColor = "white";

    cooldownTimerMaxValue = 0;
    cooldownTimerRemainingValue = 0;

    #perimeterInPixels = 0;

        /**
         * Initializes the inherited badge and cooldown maximum, then calculates
         * the rounded-frame perimeter used for the dash progress.
         * @param {string} badgeImgSrc - URL or path for the badge image.
         * @param {number} imageHeight - Drawn image height in canvas pixels.
         * @param {number} imageWidth - Drawn image width in canvas pixels.
         * @param {number|string} currentValue - Value displayed by the inherited badge.
         * @param {number} positionX - Badge top-left X coordinate.
         * @param {number} positionY - Badge top-left Y coordinate.
         * @param {number} badgeWidth - Badge background width.
         * @param {number} badgeHeight - Badge background height.
         * @param {number} cooldownTimerMaxValue - Maximum cooldown duration or amount.
         */
        constructor(badgeImgSrc, imageHeight, imageWidth, currentValue, positionX, positionY, badgeWidth, badgeHeight, cooldownTimerMaxValue) {
        super(badgeImgSrc, imageHeight, imageWidth, currentValue, positionX, positionY, badgeWidth, badgeHeight);
        this.cooldownTimerMaxValue = cooldownTimerMaxValue;
        this.#perimeterInPixels = this.#calculateCooldownBorderPerimeterInPixels();
    }

        /**
         * Draws the inherited badge layers and then adds the cooldown frame.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        draw(context) {
        this.drawBackground(context);
        this.drawBadgeImg(context);
        this.drawCurrentValue(context);
        this.#drawCooldownFrame(context);
    }

        /**
         * When the cooldown maximum is positive, calculates elapsed percentage
         * from remaining/max, sets a single dash to that elapsed length around
         * the rounded frame, and strokes it. The dash is reset to an empty array
         * and the line offset is restored after drawing.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        #drawCooldownFrame(context) {
        if (this.cooldownTimerMaxValue > 0) {
            const remainingPercentage = this.cooldownTimerRemainingValue / this.cooldownTimerMaxValue;
            const drawPercentage = this.#perimeterInPixels * (1 - remainingPercentage);
            const halfCooldownBorderWidth = this.cooldownBorderWidth / 2;
            const lineDashOffset = (this.width + halfCooldownBorderWidth - 2 * this.radius) / 2;

            context.strokeStyle = this.cooldownBorderColor;
            context.lineWidth = this.cooldownBorderWidth;
            context.lineDashOffset = -lineDashOffset;

            context.beginPath();
            context.roundRect(this.positionX - halfCooldownBorderWidth, this.positionY - halfCooldownBorderWidth,
                this.width + this.cooldownBorderWidth, this.height + this.cooldownBorderWidth,
                this.radius + halfCooldownBorderWidth);
            context.setLineDash([drawPercentage, this.#perimeterInPixels - drawPercentage]);
            context.stroke();

            context.setLineDash([]);
            context.lineDashOffset = 0;
        }
    }

        /**
         * Calculates the perimeter of the rounded rectangle used by the cooldown
         * frame, combining straight segments and a full circle from the effective
         * radius.
         * @returns {number} Rounded-frame perimeter in canvas pixels.
         */
        #calculateCooldownBorderPerimeterInPixels() {
        const radius = this.radius + this.cooldownBorderWidth / 2;

        return 2 * ((this.width + this.cooldownBorderWidth) - 2 * radius)
            + 2 * ((this.height + this.cooldownBorderWidth) - 2 * radius)
            + 2 * Math.PI * radius;
    }
}