class Stats {
    currentHealth;
    maxHealth
    attack;
    defense;
    meleeAttackRange;
    walkSpeedInPixelsPerSecond;
    runSpeedInPixelsPerSecond;

    constructor(maxHealth, attack, defense, meleeAttackRange, walkSpeedInPixelsPerSecond, runSpeedInPixelsPerSecond = walkSpeedInPixelsPerSecond * 2) {
        this.maxHealth = maxHealth;
        this.currentHealth = this.maxHealth;
        this.attack = attack;
        this.defense = defense;
        this.meleeAttackRange = meleeAttackRange;
        this.walkSpeedInPixelsPerSecond = walkSpeedInPixelsPerSecond;
        this.runSpeedInPixelsPerSecond = runSpeedInPixelsPerSecond;
    }
}