/**
 * @fileoverview Defines shared geometry, value, font, border, and corner-radius
 * state for canvas status displays. StatusBadge and StatusBar inherit this
 * base so their drawing code uses consistent text and cooldown-border styling.
 */

/**
 * Stores common dimensions, position, current value, and canvas text/border
 * defaults for status elements drawn on the game canvas.
 */
class StatusElementBase {
    height;
    width;
    positionX;
    positionY;
    currentValue;

    fontSize = 6;
    fontWeight = "bold";
    fontFamily = "system-ui";

    cooldownBorderWidth = 2;
    cooldownBorderColor = "black";

    radius = 2;

        /**
         * Initializes the element's canvas dimensions, position, and displayed value.
         * @param {number} height - Element height in canvas pixels.
         * @param {number} width - Element width in canvas pixels.
         * @param {number} positionX - X coordinate of the element's top-left corner.
         * @param {number} positionY - Y coordinate of the element's top-left corner.
         * @param {number|string} currentValue - Value displayed or represented by the element.
         */
        constructor(height, width, positionX, positionY, currentValue) {
        this.height = height;
        this.width = width;
        this.positionX = positionX;
        this.positionY = positionY;
        this.currentValue = currentValue;
    }

        /**
         * Builds the canvas font shorthand from the configured weight, size, and
         * family. The result is suitable for assigning to CanvasRenderingContext2D.font.
         * @returns {string} Font shorthand such as "bold 6px system-ui".
         */
        getFont() {
        return `${this.fontWeight} ${this.fontSize}px ${this.fontFamily}`;
    }
}