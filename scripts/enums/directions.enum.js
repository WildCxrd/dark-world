/**
 * @fileoverview Defines the two horizontal direction values used for entity
 * facing, movement, projectile travel, and directional block checks.
 */

/**
 * Horizontal direction identifiers. Negative one means left; positive one
 * means right.
 * @readonly
 * @enum {number}
 */
const DIRECTIONS = {
    /** Facing/traveling left. */
    LEFT: -1,
    /** Facing/traveling right. */
    RIGHT: 1
};