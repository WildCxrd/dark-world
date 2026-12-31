# Dark World

**Dark World** is a browser-based 2D dark-fantasy action game built with vanilla JavaScript, HTML Canvas, CSS, sprite sheets, and Web Audio.

You play as **The Forgotten One**, a knight trapped in a hostile graveyard world. Explore a side-scrolling level, defeat skeleton warriors, spearmen, and archers, collect swords and helmets, and survive until the Beast's minions are gone. Once every ordinary enemy has fallen, **Vrynn, Terror of the Eternal Twilight** emerges as the final boss.

The project currently contains one complete playable level and is designed for desktop browsers as well as touch devices in landscape orientation.

## Gameplay

- Explore a three-viewport-wide side-scrolling graveyard level.
- Fight melee and ranged enemies with a sword.
- Walk, run, jump, attack, and block.
- Use blocking to repel attacks and projectiles.
- Collect sword pickups to increase attack damage.
- Collect helmet pickups to increase defense.
- Defeat enemies to obtain their droppable items.
- Avoid enemy contact: touching an enemy also causes damage.
- After taking damage, the knight briefly becomes invincible and flashes.
- Defeat every ordinary enemy to trigger the boss sequence.
- Defeat Vrynn to win the game.

## Features

- Hand-coded HTML Canvas game loop and camera system
- Sprite-sheet animation with frame-specific timing
- Melee combat, ranged enemy attacks, projectiles, blocking, damage, and cooldowns
- Enemy aggro, pursuit, melee attack, and ranged attack behavior
- Player health, attack, and defense HUD
- Collectible sword and helmet items with stat bonuses
- Droppable enemy items
- Animated final boss with an intro sequence
- Health bars, status badges, and cooldown indicators
- Multiple background layers and decorative bats
- Keyboard and touch input
- Fullscreen mode
- Configurable effects, footsteps, voice, and music volumes
- Saved audio settings through `localStorage`
- Global mute control
- Game-over, retry, victory, and menu flows
- English JSDoc documentation for the JavaScript source

## Controls

### Desktop

| Action | Keys |
| --- | --- |
| Walk left / right | `A` / `D` or `Arrow Left` / `Arrow Right` |
| Jump forward | `W` or `Arrow Up` |
| Run | Hold `Shift` while moving |
| Attack | `Space` |
| Attack while running | Hold `Shift` and press `Space` |
| Block | Hold `Q` |

The jump control launches the knight forward in the current movement direction. If no movement key is held, the jump still uses the current facing direction.

### Touch devices

| Action | Control |
| --- | --- |
| Walk | Left / right arrow buttons |
| Jump forward | Up arrow button |
| Run | Double-tap and hold a left/right arrow button |
| Attack | Sword button |
| Block | Shield button |

Touch controls are intended for landscape orientation. The page displays a rotation prompt when the device is in portrait orientation.

## Running the Game

Dark World is a static web project. It has no build step and does not require a package manager.

### Option 1: Local HTTP server

From the repository root, start a local server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

Using an HTTP server is recommended because browser audio and asset-loading behavior can differ when opening `index.html` directly through a `file://` URL.

### Option 2: VS Code Live Server

Open the repository in VS Code, install the **Live Server** extension if needed, right-click `index.html`, and select **Open with Live Server**.

## Project Structure

```text
dark-world/
├── assets/                 Images, fonts, icons, sprite sheets, and audio
├── out/jsdoc/              Generated JSDoc HTML output, when generated
├── scripts/
│   ├── animations/         Sprite-sheet animation timing and frame calculation
│   ├── engine/             World, level, camera, input, hitbox, range, and UI helpers
│   ├── entities/
│   │   ├── enemies/        Enemy bases, skeleton types, bat, boss base, and Vrynn
│   │   ├── items/          Item base, sword, and helmet pickups
│   │   ├── player/         Player knight behavior and HUD
│   │   └── projectiles/    Projectile base and arrow behavior
│   ├── enums/              Animation and direction constants
│   ├── sounds/             Audio wrappers and animation-synchronized audio
│   ├── status/             Status bars, badges, and cooldown badges
│   ├── config.js           Saved audio configuration
│   ├── game.js             Page bootstrap, world lifecycle, fullscreen, and reset
│   └── options.js          Menu and volume-settings state
├── styles/                 Game, menu, fonts, scrollbar, and shared CSS
├── index.html              Main game page and script loading order
├── impressum.html          Legal imprint page
├── jsdoc.json              JSDoc source/output configuration
└── todo.txt                Development notes
```

## Architecture Overview

The game is a static vanilla JavaScript application. `index.html` loads each classic script explicitly in dependency order, so classes and globals are available before the page bootstrap runs.

- `game.js` initializes the page, loads saved configuration, binds controls, creates `World`, starts/reset the game, and handles fullscreen.
- `World` owns the animation-frame loop, active level, camera, collision checks, rendering, ending state, and boss spawning.
- `LevelBase` defines common level entities and update/render behavior.
- `FirstLevel` creates the current graveyard encounter, background layers, items, enemies, decorative bats, and boss sequence.
- `SpriteSheetEntity` provides movement, animations, hitboxes, combat cooldowns, attacks, damage, and animation state.
- `EnemyBase`, `RangedAttackEnemyBase`, and `BossBase` add targeting, aggro, pursuit, ranged attacks, and boss behavior.
- `PlayerCharacter` handles keyboard/touch input, jumping, running, blocking, attacks, invulnerability, and HUD values.
- `SpriteSheetAnimation` calculates frames and animation timing.
- `AudioPlayer` and its specialized subclasses handle sound playback, mute, volume, fades, and animation-synchronized audio.

## Configuration

The following settings are stored in browser `localStorage`:

- Global mute state
- Effects volume
- Footstep volume
- Voice/speech volume
- Music volume

The keys and default values are managed by `scripts/config.js`. Settings can be changed in the in-game **SETTINGS** menu.

## JSDoc

All JavaScript files under `scripts/` contain English JSDoc comments describing their role, classes, constructors, methods, parameters, return values, and side effects.

The JSDoc configuration is stored in `jsdoc.json`. If JSDoc is installed, API documentation can be generated with:

```bash
jsdoc -c jsdoc.json
```

Generated HTML is written to `out/jsdoc/`.

## Known Limitations

- The repository currently contains one playable level.
- The project is a static browser game with no automated test suite or build pipeline.
- Browser autoplay policies may require a user interaction before audio begins.
- Landscape orientation is expected for mobile play.
- Some generated or third-party files under `node_modules/` and `out/` are not part of the authored game source.
- No license file is currently included in the repository.
