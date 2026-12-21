class RangedAttackEnemy extends Enemy {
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

    shootProjectile(projectile) {
        this.shotProjectiles.push(projectile);
    }

    deleteProjectile(projectile) {
        const projectileIndex = this.shotProjectiles.indexOf(projectile);
        this.shotProjectiles.splice(projectileIndex, 1);
    }
}