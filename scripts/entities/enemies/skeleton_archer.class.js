/**
 * @fileoverview Defines the ranged skeleton archer with its combat stats, animation pool, arrow shooting, and immobile ranged behavior.
 */

/**
 * Ranged skeleton archer with 20 health, 10 attack, 5 defense, and a 400-pixel aggro range.
 */

class SkeletonArcher extends RangedAttackEnemyBase {
    ATTACK_COOLDOWN_MILLISECONDS_RANGE = new GenericRange(1500, 2000);
    aggroRange = 400;

        /**
         * Creates stats, animations, droppable items, and an idle archer at the supplied position.
         * @param {string} name - Entity display name.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         * @param {SpriteSheetEntity} targetEntity - Entity this enemy targets.
         * @param {ItemBase[]} droppableItems - Items this enemy can drop.
         */
        constructor(name, positionX, positionY, targetEntity, droppableItems = []) {
        const stats = new Stats(20, 10, 5, 20, 100, 300);
        super(name, positionX, positionY, 65, 30, stats, targetEntity);

        this.droppableItems = droppableItems;

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/enemies/Skeleton_Archer/Idle.png", 7, 60, true),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/enemies/Skeleton_Archer/Walk.png", 8, 60, true, 1000,
                new SpecificFrameAnimationAudioPlayer(
                    ["assets/sounds/Footsteps/Stone/stone_walk_1.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_2.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_3.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_4.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_5.wav"
                    ], true, 4)),
            new SpriteSheetAnimation(ANIMATION_TYPES.ATTACK, "assets/img/enemies/Skeleton_Archer/Attack_1.png", 5, 60, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_attack_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_3.wav"
                    ], true, 0),
                new GenericRange(4, 5)),
            new SpriteSheetAnimation(ANIMATION_TYPES.HURT, "assets/img/enemies/Skeleton_Archer/Hurt.png", 2, 60, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/hurt/bone_break_1.mp3",
                        "assets/sounds/hurt/bone_break_2.mp3",
                        "assets/sounds/hurt/bone_break_3.mp3",
                        "assets/sounds/hurt/bone_break_4.mp3",
                    ], true, 0
                )),
            new SpriteSheetAnimation(ANIMATION_TYPES.RANGED_ATTACK, "assets/img/enemies/Skeleton_Archer/Shot_1.png", 15, 60, false, 1000, null, null, this.shootArrow.bind(this), 13),
            new SpriteSheetAnimation(ANIMATION_TYPES.REPELLED, "assets/img/enemies/Skeleton_Archer/Hurt.png", 2, 60, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_blocked_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_3.wav"
                    ], true, 0)),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEAD, "assets/img/enemies/Skeleton_Archer/Dead.png", 5, 60, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/death/skeleton_death.mp3"], true, 0)
            ));

        this.idle();
    }

        /**
         * Updates the archer and executes its immobile ranged-or-melee behavior.
         * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
         * @returns {void} No return value.
         */
        update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);
        this.executeImmobileRangedBehaviour();
    }

        /**
         * Calculates arrow start height and adds a directed Arrow to the tracked projectiles.
         * @returns {void} No return value.
         */
        shootArrow() {
        const startHeight = this.hitbox.bottomLeftPoint.y - 72;
        super.shootProjectile(new Arrow(this.positionX, startHeight, this.currentDirection, this.showDebugBoxes));
    }
}
