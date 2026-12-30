/**
 * @fileoverview Defines numeric animation identifiers shared by entities,
 * sprite-sheet animations, sound lookup, and animation-state transitions.
 */


/**
 * Numeric animation-state identifiers used throughout the game.
 * @readonly
 * @enum {number}
 */
const ANIMATION_TYPES = {
    /** Standing idle animation. */
    IDLE: 0,
    /** Normal walking animation. */
    WALK: 1,
    /** Running animation. */
    RUN: 2,
    /** Jumping animation. */
    JUMP: 3,
    /** Standard melee attack animation. */
    ATTACK: 4,
    /** Melee attack performed while running. */
    RUN_ATTACK: 5,
    /** Ranged projectile attack animation. */
    RANGED_ATTACK: 6,
    /** Defensive block animation. */
    BLOCK: 7,
    /** Reaction when an attack is successfully defended. */
    DEFENDED: 8,
    /** Reaction when an attacker is repelled by a block. */
    REPELLED: 9,
    /** Damage reaction animation. */
    HURT: 10,
    /** Death animation. */
    DEAD: 11
};