/**
 * @fileoverview Defines ranged enemies that manage shot projectiles and choose melee or ranged attacks while staying immobile.
 */

/**
 * Immobile ranged enemy base that tracks shot projectiles and chooses melee or ranged attacks.
 */

class RangedAttackEnemyBase extends EnemyBase {
    shotProjectiles = [];

        /**
         * Initializes the enemy base and an empty projectile collection.
         * @param {string} name - Entity display name.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         * @param {number} height - Display height in pixels.
         * @param {number} width - Display width in pixels.
         * @param {Stats} stats - Combat and movement attributes.
         * @param {SpriteSheetEntity} targetEntity - Entity this enemy targets.
         */
        constructor(name, positionX, positionY, height, width, stats, targetEntity) {
        super(name, positionX, positionY, height, width, stats, targetEntity);
    }

        /**
         * Updates the enemy and every currently shot projectile.
         * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
         * @returns {void} No return value.
         */
        update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);
        this.shotProjectiles.forEach(projectile => projectile.update(elapsedMilliseconds));
    }

        /**
         * Draws all shot projectiles before drawing the enemy itself.
         * @param {CanvasRenderingContext2D} ctx - Canvas drawing context for rendering.
         * @returns {void} No return value.
         */
        draw(ctx) {
        this.shotProjectiles.forEach(projectile => projectile.draw(ctx));
        super.draw(ctx);
    }

        /**
         * If alive and in aggro, faces and melee-attacks nearby targets or ranged-attacks farther live targets; otherwise idles.
         * @returns {void} No return value.
         */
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

        /**
         * Adds a projectile to the tracked shot-projectile collection.
         * @param {ProjectileBase} projectile - Projectile to track or remove.
         * @returns {void} No return value.
         */
        shootProjectile(projectile) {
        this.shotProjectiles.push(projectile);
    }

        /**
         * Removes the first matching projectile from the tracked collection.
         * @param {ProjectileBase} projectile - Projectile to track or remove.
         * @returns {void} No return value.
         */
        deleteProjectile(projectile) {
        const projectileIndex = this.shotProjectiles.indexOf(projectile);
        this.shotProjectiles.splice(projectileIndex, 1);
    }
}
