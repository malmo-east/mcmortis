# Mortis

A Minecraft Bedrock addon that helps you recover after death. When a player dies, Mortis remembers where it happened and hands back a small survival kit on respawn.

## What it does

- **Remembers your death location.** On death, the player's coordinates and dimension are saved.
- **Tells you where you died.** After you respawn, a chat message shows the dimension and the exact X / Y / Z of your last death.
- **Gives you a starter kit.** On respawn you receive death loot to get back on your feet:
  - Iron sword
  - Iron pickaxe
  - 32 cooked beef
  - Recovery compass (points to your last death)

  Every kit item is enchanted with Curse of Vanishing, so it disappears if you die again with it — the kit is a one-time boost, not permanent gear.

## How to use

1. Build the addon:

   ```bash
   npm run build
   ```

2. Package it into an installable `.mcaddon`:

   ```bash
   npm run mcaddon
   ```

   The file is written to `dist/packages/mortis.mcaddon`. Open it with Minecraft to import the behavior and resource packs.

3. Enable **both** the Mortis behavior pack and resource pack on your world, then play. That's it — the mod works automatically whenever a player dies and respawns.

### Local development

To build and deploy changes straight into your local Minecraft `development_*_packs` folders while you work:

```bash
npm run local-deploy
```

This watches your source files and rebuilds on every change.

## Project layout

- `scripts/` — the mod's TypeScript source (`main.ts`).
- `behavior_packs/mortis/` — behavior pack manifest and definitions.
- `resource_packs/mortis/` — resource pack manifest and assets.
