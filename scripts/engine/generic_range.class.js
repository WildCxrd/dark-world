/**
 * @fileoverview Defines the small inclusive numeric range value object used by
 * sprite-sheet animations to identify attack or effect frames.
 */

/**
 * Represents an inclusive numeric interval with lower and upper endpoints.
 */
class GenericRange {
    from = 0;
    to = 0;

        /**
        * Creates a range and stores its two endpoints.
        * @param {number} from - Inclusive lower endpoint.
        * @param {number} to - Inclusive upper endpoint.
        */
        constructor(from = 0, to = 0) {
        this.from = from;
        this.to = to;
    }
}