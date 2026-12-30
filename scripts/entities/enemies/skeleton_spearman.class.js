/**
 * @fileoverview Defines the mobile skeleton spearman with its combat stats, animations, droppable items, and melee pursuit behavior.
 */

/**
 * Mobile skeleton spearman with 20 health, 13 attack, 7 defense, and 50-pixel melee range.
 */

class SkeletonSpearman extends EnemyBase {
    ATTACK_COOLDOWN_MILLISECONDS_RANGE = new GenericRange(1000, 1500);

        /**
         * Creates stats, animations, droppable items, and an idle spearman at the supplied position.
         * @param {string} name - Entity display name.
         * @param {number} positionX - Initial horizontal world coordinate.
         * @param {number} positionY - Initial vertical world coordinate.
         * @param {SpriteSheetEntity} targetEntity - Entity this enemy targets.
         * @param {ItemBase[]} droppableItems - Items this enemy can drop.
         */
        constructor(name, positionX, positionY, targetEntity, droppableItems = []) {
        const stats = new Stats(20, 13, 7, 50, 100, 300);
        super(name, positionX, positionY, 65, 30, stats, targetEntity);

        this.droppableItems = droppableItems;

        this.animationPool.push(new SpriteSheetAnimation(ANIMATION_TYPES.IDLE, "assets/img/enemies/Skeleton_Spearman/Idle.png", 7, 60, true),
            new SpriteSheetAnimation(ANIMATION_TYPES.WALK, "assets/img/enemies/Skeleton_Spearman/Walk.png", 7, 60, true, 1000,
                new SpecificFrameAnimationAudioPlayer(
                    ["assets/sounds/Footsteps/Stone/stone_walk_1.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_2.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_3.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_4.wav",
                        "assets/sounds/Footsteps/Stone/stone_walk_5.wav"
                    ], true, 4)),
            new SpriteSheetAnimation(ANIMATION_TYPES.ATTACK, "assets/img/enemies/Skeleton_Spearman/Attack_1.png", 4, 50, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_attack_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_attack_3.wav"
                    ], true, 0),
                new GenericRange(3, 4)),
            new SpriteSheetAnimation(ANIMATION_TYPES.HURT, "assets/img/enemies/Skeleton_Spearman/Hurt.png", 3, 75, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/hurt/bone_break_1.mp3",
                        "assets/sounds/hurt/bone_break_2.mp3",
                        "assets/sounds/hurt/bone_break_3.mp3",
                        "assets/sounds/hurt/bone_break_4.mp3",
                    ], true, 0
                )),
            new SpriteSheetAnimation(ANIMATION_TYPES.REPELLED, "assets/img/enemies/Skeleton_Spearman/Hurt.png", 3, 75, false, 255,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/sword_hits_and_blocks/sword_blocked_1.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_2.wav",
                        "assets/sounds/sword_hits_and_blocks/sword_blocked_3.wav"
                    ], true, 0)),
            new SpriteSheetAnimation(ANIMATION_TYPES.DEAD, "assets/img/enemies/Skeleton_Spearman/Dead.png", 5, 60, false, 500,
                new StartFrameAnimationAudioPlayer(
                    ["assets/sounds/death/skeleton_death.mp3"], true, 0)
            ));

        this.idle();
    }

        /**
         * Updates the spearman and executes mobile melee pursuit or attack behavior.
         * @param {number} elapsedMilliseconds - Milliseconds elapsed since the previous update.
         * @returns {void} No return value.
         */
        update(elapsedMilliseconds) {
        super.update(elapsedMilliseconds);
        this.executeMobileMeleeBehaviour(elapsedMilliseconds);
    }
}
