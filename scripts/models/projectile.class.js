class Projectile extends SingleImageEntity {
    DAMAGE = 0;

    speedInPixelsPerSecond;
    direction;
    projectileWidth;
    projectileHeight;
    hitbox;

    wasBlocked = false;

    showDebugBoxes;

    constructor(positionX, positionY, imagePath, imageWidth, imageHeight, projectileWidth, projectileHeight, speedInPixelsPerSecond, direction, showDebugBoxes) {
        super(positionX, positionY, imagePath, imageWidth, imageHeight);
        this.projectileWidth = projectileWidth;
        this.projectileHeight = projectileHeight;
        this.speedInPixelsPerSecond = speedInPixelsPerSecond;
        this.direction = direction;
        this.showDebugBoxes = showDebugBoxes;
    }

    update(elapsedMilliseconds) {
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

    draw(ctx) {
        if (this.direction == DIRECTIONS.LEFT) {
            ctx.save();
            ctx.translate(2 * this.positionX, 0);
            ctx.scale(this.direction, 1);
            super.draw(ctx);
            ctx.restore();
        }
        else {
            super.draw(ctx);
        }

        if (this.showDebugBoxes) {
            this.drawDebugBoxes(ctx);
        }
    }

    drawDebugBoxes(ctx) {
        ctx.strokeStyle = "red";
        const width = this.hitbox.upperRightPoint.x - this.hitbox.upperLeftPoint.x;
        const height = this.hitbox.bottomRightPoint.y - this.hitbox.upperRightPoint.y;
        ctx.strokeRect(this.hitbox.upperLeftPoint.x, this.hitbox.upperLeftPoint.y, width, height);
    }

    calculateHitbox() {
        const halfImageHeight = this.height / 2;
        const halfProjectileHeight = this.projectileHeight / 2;

        this.hitbox = new Hitbox();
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

    toggleDebugRectangles() {
        this.showDebugBoxes = !this.showDebugBoxes;
    }
}