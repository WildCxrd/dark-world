class ProjectileBase extends SingleImageEntity {
    DAMAGE = 0;

    speedInPixelsPerSecond;
    direction;
    projectileWidth;
    projectileHeight;

    wasBlocked = false;

    constructor(positionX, positionY, imagePath, imageWidth, imageHeight, projectileWidth, projectileHeight, speedInPixelsPerSecond, direction, showDebugBoxes) {
        super(positionX, positionY, imagePath, imageWidth, imageHeight);
        this.projectileWidth = projectileWidth;
        this.projectileHeight = projectileHeight;
        this.speedInPixelsPerSecond = speedInPixelsPerSecond;
        this.direction = direction;
        this.showDebugBoxes = showDebugBoxes;
    }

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