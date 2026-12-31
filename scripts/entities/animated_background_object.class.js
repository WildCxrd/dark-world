/**
 * @fileoverview Defines a looping, horizontally scrolling sprite-sheet
 * background entity.
 */

/**
 * A looping, horizontally scrolling sprite-sheet background object.
 */
class AnimatedBackgroundObject extends BackgroundObject {
    frameWidth;
    frameHeight;
    framesCount;
    columns;
    duration;
    frameDuration;
    currentFrame = 0;
    elapsedInAnimation = 0;
    scrollOffset = 0;
    scrollSpeed;
    repeatWidth;

    /**
     * Creates an animated background that repeats across a configured level width.
     * @param {number} positionX - Initial horizontal world coordinate.
     * @param {number} positionY - Initial vertical world coordinate.
     * @param {string} imagePath - Sprite-sheet URL.
     * @param {number} width - Display width of one repeated background copy.
     * @param {number} height - Display height of one repeated background copy.
     * @param {number} parallaxFactor - Camera movement multiplier.
     * @param {number} repeatWidth - World width across which the background repeats.
     * @param {number} frameWidth - Source width of one frame.
     * @param {number} frameHeight - Source height of one frame.
     * @param {number} framesCount - Number of frames in the sprite sheet.
     * @param {number} columns - Number of frame columns in the sprite sheet.
     * @param {number} duration - Full animation duration in milliseconds.
     * @param {number} scrollSpeed - Leftward scroll speed in pixels per second.
     */
    constructor(positionX, positionY, imagePath, width, height, parallaxFactor = 1,
        repeatWidth = width, frameWidth, frameHeight, framesCount, columns,
        duration, scrollSpeed) {
        super(positionX, positionY, imagePath, width, height, parallaxFactor);
        this.frameWidth = frameWidth;
        this.frameHeight = frameHeight;
        this.framesCount = framesCount;
        this.columns = columns;
        this.duration = duration;
        this.frameDuration = duration / framesCount;
        this.scrollSpeed = scrollSpeed;
        this.repeatWidth = repeatWidth;
    }

    /**
     * Advances the frame sequence and leftward scroll offset.
     * @param {number} elapsedMilliseconds - Clamped elapsed frame time.
     * @returns {void}
     */
    update(elapsedMilliseconds) {
        this.elapsedInAnimation += elapsedMilliseconds;
        while (this.elapsedInAnimation >= this.frameDuration) {
            this.elapsedInAnimation -= this.frameDuration;
            this.currentFrame = (this.currentFrame + 1) % this.framesCount;
        }

        this.scrollOffset += this.scrollSpeed * elapsedMilliseconds / 1000;
        if (this.scrollOffset >= this.width) {
            this.scrollOffset %= this.width;
        }
    }

    /**
     * Draws the current frame repeatedly across the configured level width.
     * @param {CanvasRenderingContext2D} ctx - Target drawing context.
     * @returns {void}
     */
    draw(ctx) {
        const sourceX = (this.currentFrame % this.columns) * this.frameWidth;
        const sourceY = Math.floor(this.currentFrame / this.columns) * this.frameHeight;
        const copyCount = Math.ceil(this.repeatWidth / this.width);

        for (let copyIndex = -1; copyIndex <= copyCount; copyIndex++) {
            const drawX = this.positionX + copyIndex * this.width - this.scrollOffset;
            ctx.drawImage(this.image, sourceX, sourceY, this.frameWidth, this.frameHeight,
                Math.round(drawX), Math.round(this.positionY), this.width, this.height);
        }

        if (this.showDebugBoxes) {
            this.drawDebugBoxes(ctx);
        }
    }
}
