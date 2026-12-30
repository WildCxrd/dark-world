/**
 * @fileoverview Defines the minimal two-dimensional point value object used
 * throughout Dark World's collision, positioning, and rendering code.
 */

/**
 * Stores an x/y coordinate pair.
 */
class Point {
    x;
    y;

        /**
        * Creates a point at the supplied coordinates.
        * @param {number} x - Horizontal coordinate.
        * @param {number} y - Vertical coordinate.
        */
        constructor(x, y){
        this.x = x;
        this.y = y;
    }
}