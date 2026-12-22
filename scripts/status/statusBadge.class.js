class StatusBadge extends StatusElementBase {
    imageHeight;
    imageWidth;

    backgroundColor = "black";
    backgroundAlpha = 0.5;

    #badgeImage = new Image();

    constructor(badgeImgSrc, imageHeight, imageWidth, currentValue, positionX, positionY, badgeWidth, badgeHeight) {
        super(badgeHeight, badgeWidth, positionX, positionY, currentValue);

        this.imageHeight = imageHeight;
        this.imageWidth = imageWidth;
        this.#badgeImage.src = badgeImgSrc;
    }

    draw(context) {
        this.drawBackground(context);
        this.drawBadgeImg(context);
        this.drawCurrentValue(context);
    }

    drawBackground(context) {
        const currentGlobalAlpha = context.globalAlpha;

        context.globalAlpha = this.backgroundAlpha;
        context.fillStyle = this.backgroundColor;
        context.beginPath();
        context.roundRect(this.positionX, this.positionY, this.width, this.height, this.radius);
        context.fill();

        context.globalAlpha = currentGlobalAlpha;
    }

    drawBadgeImg(context) {
        context.drawImage(this.#badgeImage, this.positionX, this.positionY, this.imageWidth, this.imageHeight);
    }

    drawCurrentValue(context) {
        context.fillStyle = "white";
        context.font = this.getFont();
        context.textAlign = "right";
        context.fillText(this.currentValue, this.positionX + this.width - this.cooldownBorderWidth, this.positionY + this.imageHeight / 2);
    }
}