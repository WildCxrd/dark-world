class SingleImageEntity extends MovableObject {
    image;
    width;
    height;
    hitbox = new Hitbox();
    showDebugBoxes = false;

    constructor(positionX, positionY, imagePath, width, height) {
        super(positionX, positionY);
        this.image = new Image();
        this.image.src = imagePath;
        this.width = width;
        this.height = height;
        this.calculateHitbox();
    }

    update() {
        this.calculateHitbox();
    }

    draw(ctx) {
        this.drawImage(ctx);

        if (this.showDebugBoxes) {
            this.drawDebugBoxes(ctx);
        }
    }

    drawImage(ctx) {
        if (this.width != undefined && this.height != undefined) {
            ctx.drawImage(this.image, Math.round(this.positionX), Math.round(this.positionY), this.width, this.height);
        }
        else {
            ctx.drawImage(this.image, Math.round(this.positionX), Math.round(this.positionY));
        }
    }

    calculateHitbox() {
        this.hitbox.upperLeftPoint = new Point(this.positionX, this.positionY);
        this.hitbox.upperRightPoint = new Point(this.positionX + this.width, this.positionY);
        this.hitbox.bottomLeftPoint = new Point(this.positionX, this.positionY + this.height);
        this.hitbox.bottomRightPoint = new Point(this.positionX + this.width, this.positionY + this.height);
    }

    drawDebugBoxes(ctx) {
        ctx.strokeStyle = "orange";
        const width = this.hitbox.upperRightPoint.x - this.hitbox.upperLeftPoint.x;
        const height = this.hitbox.bottomRightPoint.y - this.hitbox.upperRightPoint.y;
        ctx.strokeRect(this.hitbox.upperLeftPoint.x, this.hitbox.upperLeftPoint.y, width, height);
    }

    toggleDebugBoxes() {
        this.showDebugBoxes = !this.showDebugBoxes;
    }
}