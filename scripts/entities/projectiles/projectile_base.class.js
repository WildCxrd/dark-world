/**
 * @fileoverview Defines directional projectile movement, blocked-projectile falling, image flipping, hitbox geometry, and damage data.
 */

/**
 * Directional projectile that moves, flips, falls when blocked, and exposes projectile hitbox geometry.
 */

class ProjectileBase extends SingleImageEntity {
    DAMAGE = 0;

    speedInPixelsPerSecond;
    direction;
    projectileWidth;
    projectileHeight;

    wasBlocked = false;

        /**
         * Stores projectile dimensions, speed, direction, debug setting, and loads the source image.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         * @param {string} imagePath - URL of the image to load.
         * @param {number} imageWidth - Source image display width.
         * @param {number} imageHeight - Source image display height.
         * @param {number} projectileWidth - Projectile hitbox width.
         * @param {number} projectileHeight - Projectile hitbox height.
         * @param {number} speedInPixelsPerSecond - Projectile speed in pixels per second.
         * @param {string} direction - Horizontal direction constant.
         * @param {boolean} showDebugBoxes - Whether debug bounds are drawn.
         */
        constructor(positionX, positionY, imagePath, imageWidth, imageHeight, projectileWidth, projectileHeight, speedInPixelsPerSecond, direction, showDebugBoxes) {
        super(positionX, positionY, imagePath, imageWidth, imageHeight);
        this.projectileWidth = projectileWidth;
        this.projectileHeight = projectileHeight;
        this.speedInPixelsPerSecond = speedInPixelsPerSecond;
        this.direction = direction;
        this.showDebugBoxes = showDebugBoxes;
    }

        /**
         * Recalculates hitbox; if blocked, reverses horizontally and falls, otherwise moves in its direction.
         * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
         * @returns {void} No return value.
         */
        update(elapsedMilliseconds) {
        super.update();

        if (this.wasBlocked) {
            this.direction == DIRECTIONS.LEFT ? super.moveRight(this.calcaulateDistanceInPixels(200, elapsedMilliseconds)) : super.moveLeft(this.calcaulateDistanceInPixels(200, elapsedMilliseconds));
            super.moveDown(this.calcaulateDistanceInPixels(800, elapsedMilliseconds));
        }
        else {
            if (this.direction == DIRECTIONS.LEFT) {
                super.moveLeft(this.calcaulateDistanceInPixels(this.speedInPixelsPerSecond, elapsedMilliseconds));
            } else {
                super.moveRight(this.calcaulateDistanceInPixels(this.speedInPixelsPerSecond, elapsedMilliseconds));
            }
            this.calculateHitbox();
        }
    }

        /**
         * Flips the canvas horizontally for leftward projectiles before drawing the source image.
         * @param {CanvasRenderingContext2D} ctx - Canvas drawing context for rendering.
         * @returns {void} No return value.
         */
        drawImage(ctx) {
        if (this.direction == DIRECTIONS.LEFT) {
            ctx.save();
            ctx.translate(2 * this.positionX, 0);
            ctx.scale(this.direction, 1);
            super.drawImage(ctx);
            ctx.restore();
        }
        else {
            super.drawImage(ctx);
        }
    }

        /**
         * Builds a narrow projectile hitbox centered vertically on the source image for the current direction.
         * @returns {void} No return value.
         */
        calculateHitbox() {
        const halfImageHeight = this.height / 2;
        const halfProjectileHeight = this.projectileHeight / 2;

        if (this.direction == DIRECTIONS.LEFT) {
            this.hitbox.upperLeftPoint = new Point(this.positionX - this.projectileWidth, this.positionY + halfImageHeight - halfProjectileHeight);
            this.hitbox.upperRightPoint = new Point(this.positionX, this.positionY + halfImageHeight - halfProjectileHeight);
            this.hitbox.bottomLeftPoint = new Point(this.positionX - this.projectileWidth, this.positionY + halfImageHeight + halfProjectileHeight);
            this.hitbox.bottomRightPoint = new Point(this.positionX, this.positionY + halfImageHeight + halfProjectileHeight);
        } else {
            this.hitbox.upperLeftPoint = new Point(this.positionX, this.positionY + halfImageHeight - halfProjectileHeight);
            this.hitbox.upperRightPoint = new Point(this.positionX + this.projectileWidth, this.positionY + halfImageHeight - halfProjectileHeight);
            this.hitbox.bottomLeftPoint = new Point(this.positionX, this.positionY + halfImageHeight + halfProjectileHeight);
            this.hitbox.bottomRightPoint = new Point(this.positionX + this.projectileWidth, this.positionY + halfImageHeight + halfProjectileHeight);
        }
    }
}
