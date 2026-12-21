class StatusBadge extends StatusElementBase {
    imageHeight;
    imageWidth;

    badgeImage = new Image();

    constructor(badgeImgSrc, imageHeight, imageWidth, currentValue, positionX, positionY, badgeWidth, badgeHeight) {
        super(badgeHeight, badgeWidth, positionX, positionY, currentValue);

        this.imageHeight = imageHeight;
        this.imageWidth = imageWidth;
        this.badgeImage.src = badgeImgSrc;
    }

    draw(context) {
        this.drawBackground(context);
        this.drawBadgeImg(context);
        this.drawValue(context);
    }

    drawBackground(context) {
        const halfFrameBorderWidth = this.frameBorder / 2;

        const currentGlobalAlpha = context.globalAlpha;
        context.globalAlpha = 0.5;
        context.fillStyle = this.borderColor;
        context.beginPath();
        context.roundRect(this.positionX - halfFrameBorderWidth, this.positionY - halfFrameBorderWidth, this.width + this.frameBorder, this.height + this.frameBorder, this.radius);
        context.fill();
        context.globalAlpha = currentGlobalAlpha;
    }

    drawBadgeImg(context) {
        context.drawImage(this.badgeImage, Math.round(this.positionX), Math.round(this.positionY), this.imageWidth, this.imageHeight);
    }

    drawBorder(context) {
        const halfFrameBorderWidth = this.frameBorder / 2;

        context.fillStyle = this.borderColor;
        context.beginPath();
        context.roundRect(this.positionX - halfFrameBorderWidth, this.positionY - halfFrameBorderWidth, this.imageWidth + this.frameBorder, this.imageHeight + this.frameBorder, this.radius);
        context.fill();
    }

    drawValue(context) {
        context.fillStyle = "white";
        context.font = this.getFont();
        context.textAlign = "right";
        context.fillText(this.currentValue, this.positionX + this.width - this.frameBorder, this.positionY + this.imageHeight / 2);
    }

    getFont() {
        return `${this.fontWeight} ${this.fontSize}px ${this.fontFamily}`;
    }
}