/**
 * @fileoverview Defines a positioned entity that loads and draws one image, recalculates its hitbox, and optionally shows debug bounds.
 */

/**
 * A positioned entity that loads one image and maintains a rectangular hitbox.
 */

class SingleImageEntity extends MovableObject {
    image;
    width;
    height;
    hitbox = new Hitbox();
    showDebugBoxes = false;

        /**
         * Loads the image, stores dimensions, calls the base constructor, and calculates the initial hitbox.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         * @param {string} imagePath - URL of the image to load.
         * @param {number} width - Display width in pixels.
         * @param {number} height - Display height in pixels.
         */
        constructor(positionX, positionY, imagePath, width, height) {
        super(positionX, positionY);
        this.image = new Image();
        this.image.src = imagePath;
        this.width = width;
        this.height = height;
        this.calculateHitbox();
    }

        /**
         * Recalculates the hitbox after position or dimension changes.
         * @returns {void} No return value.
         */
        update() {
        this.calculateHitbox();
    }

        /**
         * Draws the image and, when enabled, the orange hitbox debug rectangle.
         * @param {CanvasRenderingContext2D} ctx - Canvas drawing context for rendering.
         * @returns {void} No return value.
         */
        draw(ctx) {
        this.drawImage(ctx);

        if (this.showDebugBoxes) {
            this.drawDebugBoxes(ctx);
        }
    }

        /**
         * Draws the loaded image at rounded coordinates, using explicit dimensions when both are defined.
         * @param {CanvasRenderingContext2D} ctx - Canvas drawing context for rendering.
         * @returns {void} No return value.
         */
        drawImage(ctx) {
        if (this.width != undefined && this.height != undefined) {
            ctx.drawImage(this.image, Math.round(this.positionX), Math.round(this.positionY), this.width, this.height);
        }
        else {
            ctx.drawImage(this.image, Math.round(this.positionX), Math.round(this.positionY));
        }
    }

        /**
         * Rebuilds all four hitbox corners from position and dimensions.
         * @returns {void} No return value.
         */
        calculateHitbox() {
        this.hitbox.upperLeftPoint = new Point(this.positionX, this.positionY);
        this.hitbox.upperRightPoint = new Point(this.positionX + this.width, this.positionY);
        this.hitbox.bottomLeftPoint = new Point(this.positionX, this.positionY + this.height);
        this.hitbox.bottomRightPoint = new Point(this.positionX + this.width, this.positionY + this.height);
    }

        /**
         * Draws the hitbox as an orange outlined rectangle.
         * @param {CanvasRenderingContext2D} ctx - Canvas drawing context for rendering.
         * @returns {void} No return value.
         */
        drawDebugBoxes(ctx) {
        ctx.strokeStyle = "orange";
        const width = this.hitbox.upperRightPoint.x - this.hitbox.upperLeftPoint.x;
        const height = this.hitbox.bottomRightPoint.y - this.hitbox.upperRightPoint.y;
        ctx.strokeRect(this.hitbox.upperLeftPoint.x, this.hitbox.upperLeftPoint.y, width, height);
    }

        /**
         * Inverts the debug-box visibility flag.
         * @returns {void} No return value.
         */
        toggleDebugBoxes() {
        this.showDebugBoxes = !this.showDebugBoxes;
    }
}
