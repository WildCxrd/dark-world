class Stats {
    currentHealth;
    maxHealth
    attack;
    defense;
    meleeAttackRange;
    walkSpeedInPixelsPerSecond;
    jumpSpeedInPixelsPerSecond;
    runSpeedInPixelsPerSecond;

    constructor(maxHealth, attack, defense, meleeAttackRange, walkSpeedInPixelsPerSecond, jumpSpeedInPixelsPerSecond, runSpeedInPixelsPerSecond = walkSpeedInPixelsPerSecond * 2) {
        this.maxHealth = maxHealth;
        this.currentHealth = this.maxHealth;
        this.attack = attack;
        this.defense = defense;
        this.meleeAttackRange = meleeAttackRange;
        this.walkSpeedInPixelsPerSecond = walkSpeedInPixelsPerSecond;
        this.jumpSpeedInPixelsPerSecond = jumpSpeedInPixelsPerSecond;
        this.runSpeedInPixelsPerSecond = runSpeedInPixelsPerSecond;
    }
}