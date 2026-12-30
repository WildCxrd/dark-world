/**
 * @fileoverview Defines the four-corner collision box used by game entities.
 * It derives width, height, center, and anchor coordinates from its points.
 */

/**
 * Stores four corner points for an entity's collision rectangle and calculates
 * geometry from those points.
 */
class Hitbox {
    upperLeftPoint;
    upperRightPoint;
    bottomLeftPoint;
    bottomRightPoint;

        /**
        * Creates a rectangular hitbox from four corner points.
        * @param {Point} upperLeftPoint - Upper-left corner.
        * @param {Point} upperRightPoint - Upper-right corner.
        * @param {Point} bottomLeftPoint - Lower-left corner.
        * @param {Point} bottomRightPoint - Lower-right corner.
        */
        constructor(upperLeftPoint,
        upperRightPoint,
        bottomLeftPoint,
        bottomRightPoint,) {
        this.upperLeftPoint = upperLeftPoint;
        this.upperRightPoint = upperRightPoint;
        this.bottomLeftPoint = bottomLeftPoint;
        this.bottomRightPoint = bottomRightPoint;
    }

        /**
        * Calculates the rectangle's anchor displacement from the lower-left corner
        * to the lower-right/upper-right difference.
        * @returns {Point} A point containing width as x and height as y.
        */
        calculateAnchorPoint() {
        return new Point(this.bottomRightPoint.x - this.bottomLeftPoint.x,
            this.bottomRightPoint.y - this.upperRightPoint.y);
    }

        /**
        * Calculates the geometric center of the hitbox.
        * @returns {Point} A point at the horizontal and vertical midpoint.
        */
        calculateCenterPoint() {
        return new Point(this.calculateCenterPositionX(), this.calculateCenterPositionY());
    }

        /**
        * Calculates the horizontal coordinate of the hitbox center.
        * @returns {number} Lower-right x minus half the width.
        */
        calculateCenterPositionX() {
        return this.bottomRightPoint.x - (this.calculateWidth() / 2);
    }

        /**
        * Calculates the vertical coordinate of the hitbox center.
        * @returns {number} Upper-right y plus half the height.
        */
        calculateCenterPositionY() {
        return this.upperRightPoint.y + (this.calculateHeight() / 2);
    }

        /**
        * Calculates horizontal width from lower-left to lower-right x.
        * @returns {number} Width in pixels.
        */
        calculateWidth() {
        return this.bottomRightPoint.x - this.bottomLeftPoint.x;
    }

        /**
        * Calculates vertical height from upper-right to lower-right y.
        * @returns {number} Height in pixels.
        */
        calculateHeight() {
        return this.bottomRightPoint.y - this.upperRightPoint.y;
    }
}