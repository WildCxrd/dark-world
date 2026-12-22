class StatusElementBase {
    height;
    width;
    positionX;
    positionY;
    currentValue;

    fontSize = 6;
    fontWeight = "bold";
    fontFamily = "system-ui";

    cooldownBorderWidth = 2;
    cooldownBorderColor = "black";

    radius = 2;

    constructor(height, width, positionX, positionY, currentValue) {
        this.height = height;
        this.width = width;
        this.positionX = positionX;
        this.positionY = positionY;
        this.currentValue = currentValue;
    }

    getFont() {
        return `${this.fontWeight} ${this.fontSize}px ${this.fontFamily}`;
    }
}