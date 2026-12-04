class SingleImageObject extends MovableObject {
    image;
    width;
    height;

    constructor(positionX, positionY, imagePath, width, height) {
        super(positionX, positionY);
        this.image = new Image();
        this.image.src = imagePath;
        this.width = width;
        this.height = height;
    }

    draw(ctx) {
        if (this.width != undefined && this.height != undefined) {
            ctx.drawImage(this.image, this.positionX, this.positionY, this.width, this.height);
        }
        else {
            ctx.drawImage(this.image, this.positionX, this.positionY);
        }
    }
}