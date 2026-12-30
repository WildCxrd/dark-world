class RangedAttackEnemyBase extends EnemyBase {
    shotProjectiles = [];

    constructor(name, positionX, positionY, height, width, stats, targetEntity) {
        super(name, positionX, positionY, height, width, stats, targetEntity);
    }

    update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);
        this.shotProjectiles.forEach(projectile => projectile.update(elapsedMilliseconds));
    }

    draw(ctx) {
        this.shotProjectiles.forEach(projectile => projectile.draw(ctx));
        super.draw(ctx);
    }

    executeImmobileRangedBehaviour() {
        if (!this.checkIsDead()) {
            if (this.checkTargetIsWithinAggroRange()) {
                if (this.checkTargetIsWithinMeleeAttackRange()) {
                    if (!this.targetEntity.checkIsDead() && this.checkCanAttack()) {
                        this.currentDirection = this.getDirectionToTarget();
                        this.meleeAttack();
                    }
                    else {
                        this.idle();
                    }
                }
                else {
                    if (!this.targetEntity.checkIsDead() && this.checkCanAttack()) {
                        this.currentDirection = this.getDirectionToTarget();
                        this.rangedAttack();
                    } else {
                        this.idle();
                    }
                }
            }
            else {
                this.idle();
            }
        }
    }

    shootProjectile(projectile) {
        this.shotProjectiles.push(projectile);
    }

    deleteProjectile(projectile) {
        const projectileIndex = this.shotProjectiles.indexOf(projectile);
        this.shotProjectiles.splice(projectileIndex, 1);
    }
}