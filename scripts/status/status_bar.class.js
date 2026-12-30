/**
 * @fileoverview Defines a canvas status bar with a bordered rounded frame,
 * dark fill background, proportional colored fill, optional label, and
 * current/max text. It represents health, mana, or other bounded game values.
 */

/**
 * Draws a bounded status value as a proportional rounded bar and exposes the
 * fill-width calculation used by its drawing routine.
 */
class StatusBar extends StatusElementBase {
    maxValue;
    color;
    label;

    labelOffset = 2;
    labelTextAlign = "left";

        /**
         * Initializes the bar geometry, maximum value, fill color, and optional
         * label. The current value begins at the maximum.
         * @param {number} maxValue - Maximum represented value and initial current value.
         * @param {number} height - Bar height in canvas pixels.
         * @param {number} width - Bar width in canvas pixels.
         * @param {number} positionX - Bar top-left X coordinate.
         * @param {number} positionY - Bar top-left Y coordinate.
         * @param {string} color - Canvas fill color for the proportional fill.
         * @param {string|null} [label=null] - Optional text shown above the bar.
         */
        constructor(maxValue, height, width, positionX, positionY, color, label = null) {
        super(height, width, positionX, positionY, maxValue);

        this.color = color;
        this.label = label;
        this.maxValue = maxValue;
    }

        /**
         * Draws the border, dark fill background, proportional fill, optional
         * label, and current/max values in that order.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        draw(context) {
        this.drawBorder(context);
        this.drawFillBackground(context);
        this.drawCurrentFill(context);
        this.drawLabel(context);
        this.drawValues(context);
    }

        /**
         * Draws a rounded border around the bar, extending half of the configured
         * border width beyond each edge.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        drawBorder(context) {
        const halfFrameBorderWidth = this.cooldownBorderWidth / 2;

        context.fillStyle = this.cooldownBorderColor;
        context.beginPath();
        context.roundRect(this.positionX - halfFrameBorderWidth, this.positionY - halfFrameBorderWidth, this.width + this.cooldownBorderWidth, this.height + this.cooldownBorderWidth, this.radius);
        context.fill();
    }

        /**
         * Draws the bar's inner rounded black background.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        drawFillBackground(context) {
        context.fillStyle = "black";
        context.beginPath();
        context.roundRect(this.positionX, this.positionY, this.width, this.height, this.radius);
        context.fill();
    }

        /**
         * Draws the configured fill color across the width returned by
         * calculateCurrentValueWidth, clamped to zero by that method.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        drawCurrentFill(context) {
        context.fillStyle = this.color;
        context.beginPath();
        context.roundRect(this.positionX, this.positionY, this.calculateCurrentValueWidth(), this.height, this.radius);
        context.fill();
    }

        /**
         * When a label exists, draws it above the bar in black using the base
         * font. Center alignment places it at the bar midpoint; every other
         * alignment uses the bar's left edge.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        drawLabel(context) {
        if (this.label != null) {
            context.fillStyle = "black";
            context.font = this.getFont();
            context.textAlign = this.labelTextAlign;

            if (this.labelTextAlign == "center") {
                context.fillText(this.label, this.positionX + (this.width / 2), this.positionY - this.cooldownBorderWidth - this.labelOffset);
            }
            else {
                context.fillText(this.label, this.positionX, this.positionY - this.cooldownBorderWidth - this.labelOffset);
            }
        }
    }

        /**
         * Draws "current/max" in centered white text at the bar's visual midpoint.
         * @param {CanvasRenderingContext2D} context - Canvas 2D drawing context.
         * @returns {void}
         */
        drawValues(context) {
        const valuesText = `${this.currentValue}/${this.maxValue}`;
        context.fillStyle = "white";
        context.font = this.getFont();
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText(valuesText, this.positionX + this.width / 2, this.positionY + this.height / 2);
    }

        /**
         * Calculates the fill width as the bar width multiplied by
         * currentValue/maxValue. Negative results are clamped to zero, while
         * values above max can produce widths wider than the bar.
         * @returns {number} Fill width in canvas pixels, with negative results clamped to zero.
         */
        calculateCurrentValueWidth() {
        const percentage = this.currentValue / this.maxValue;
        const result = this.width * percentage;
        return result > 0 ? result : 0;
    }
}