class Stats {
        ATTACK_RANGE = 50;

        currentHealth;
        maxHealth
        attack;
        defense;

        constructor(maxHealth, attack, defense){
            this.maxHealth = maxHealth;
            this.currentHealth = this.maxHealth;
            this.attack = attack;
            this.defense = defense;
        }
}