class Boss extends Enemy {
    introAnimationHasStarted = false;
    introAnimationHasEnded = false;

    constructor(name, positionX, positionY, height, width, stats, targetEntity) {
        super(name, positionX, positionY, height, width, stats, targetEntity);

        this.healthBar = new StatusBar(this.stats.maxHealth, 10, width, this.positionX, this.positionY, "darkRed", name);
        this.healthBar.borderColor = "silver";
        this.healthBar.frameBorder = 4;
        this.healthBar.labelTextAlign = "center";
    }

    playIntroAnimation() {

    }
}