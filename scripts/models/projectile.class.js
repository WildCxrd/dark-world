class Projectile extends SingleImageEntity {
    DAMAGE = 0;

    speedInPixelsPerSecond;
    direction;
    projectileWidth;
    projectileHeight;
    hitbox;
    parablePoints = [];

    showDebugBoxes = false;

    constructor(positionX, positionY, imagePath, imageWidth, imageHeight, projectileWidth, projectileHeight, speedInPixelsPerSecond, direction) {
        super(positionX, positionY, imagePath, imageWidth, imageHeight);
        this.projectileWidth = projectileWidth;
        this.projectileHeight = projectileHeight;
        this.speedInPixelsPerSecond = speedInPixelsPerSecond;
        this.direction = direction;
    }

    update(elapsedMilliseconds) {
        this.calculateHitbox();

        if (this.direction == DIRECTIONS.LEFT) {
            super.moveLeft(this.calcaulateDistanceInPixels(this.speedInPixelsPerSecond, elapsedMilliseconds));
        } else {
            super.moveRight(this.calcaulateDistanceInPixels(this.speedInPixelsPerSecond, elapsedMilliseconds));
        }
    }

    draw(ctx) {
        if (this.direction == DIRECTIONS.LEFT) {
            ctx.save();
            ctx.translate(2 * this.positionX, 0);
            ctx.scale(this.direction, 1);
            super.draw(ctx);
            ctx.restore();

            if (this.showDebugBoxes) {
                this.drawDebugBoxes(ctx);
            }
        }
        else {
            super.draw(ctx);
        }
    }

    drawDebugBoxes(ctx) {
        ctx.strokeStyle = "red";
        const width = this.hitbox.upperRightPoint.x - this.hitbox.upperLeftPoint.x;
        const height = this.hitbox.bottomRightPoint.y - this.hitbox.upperRightPoint.y;
        ctx.strokeRect(this.hitbox.upperLeftPoint.x, this.hitbox.upperLeftPoint.y, width, height);
    }

    calculateHitbox() {
        this.hitbox = new Hitbox();
        const halfImageHeight = this.height / 2;
        const halfProjectileHeight = this.projectileHeight / 2;
        if (this.direction == DIRECTIONS.LEFT) {
            this.hitbox.upperLeftPoint = new Point(this.positionX - this.projectileWidth, this.positionY + halfImageHeight - halfProjectileHeight);
            this.hitbox.upperRightPoint = new Point(this.positionX, this.positionY + halfImageHeight - halfProjectileHeight);
            this.hitbox.bottomLeftPoint = new Point(this.positionX - this.projectileWidth, this.positionY + halfImageHeight + halfProjectileHeight);
            this.hitbox.bottomRightPoint = new Point(this.positionX, this.positionY + halfImageHeight + halfProjectileHeight);
        } else {

        }

    }

    toggleDebugRectangles() {
        this.showDebugBoxes = !this.showDebugBoxes;
    }
}