class Stats {
        MELEE_ATTACK_RANGE = 20;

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