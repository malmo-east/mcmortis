import {
  world,
  system,
  ItemStack,
  EnchantmentTypes,
  Player,
  type Vector3,
  type Enchantment,
} from "@minecraft/server";

const DEATH_LOOT: string[] = [
  "minecraft:iron_sword",
  "minecraft:iron_pickaxe",
  "minecraft:cooked_beef",
  "minecraft:recovery_compass",
];

const MEAT_COUNT = 32;

const DP_X = "mortis:deathX";
const DP_Y = "mortis:deathY";
const DP_Z = "mortis:deathZ";
const DP_DIM = "mortis:deathDim";
const DP_PENDING = "mortis:pendingLoot";

function applyVanishing(item: ItemStack): void {
  const enchantable = item.getComponent("minecraft:enchantable");
  if (!enchantable) return;

  const vanishing = EnchantmentTypes.get("vanishing");
  if (!vanishing) return;

  const ench: Enchantment = { type: vanishing, level: 1 };
  try {
    if (enchantable.canAddEnchantment(ench)) {
      enchantable.addEnchantment(ench);
    }
  } catch {
    // ignore items that cannot take this enchantment
  }
}

function makeLootItem(typeId: string): ItemStack {
  const amount = typeId === "minecraft:cooked_beef" ? MEAT_COUNT : 1;
  const item = new ItemStack(typeId, amount);
  applyVanishing(item);
  return item;
}

function giveDeathLoot(player: Player): void {
  const inventory = player.getComponent("minecraft:inventory");
  const container = inventory?.container;
  if (!container) return;

  for (const typeId of DEATH_LOOT) {
    const item = makeLootItem(typeId);
    const leftover = container.addItem(item);
    if (leftover) {
      player.dimension.spawnItem(leftover, player.location);
    }
  }
}

function formatDim(dimId: string): string {
  switch (dimId) {
    case "minecraft:overworld":
      return "Overworld";
    case "minecraft:nether":
      return "Nether";
    case "minecraft:the_end":
      return "The End";
    default:
      return dimId;
  }
}

world.afterEvents.entityDie.subscribe((event) => {
  const entity = event.deadEntity;
  if (!(entity instanceof Player)) return;

  const player = entity;
  const loc: Vector3 = player.location;
  const x = Math.floor(loc.x);
  const y = Math.floor(loc.y);
  const z = Math.floor(loc.z);
  const dimId = player.dimension.id;

  player.setDynamicProperty(DP_X, x);
  player.setDynamicProperty(DP_Y, y);
  player.setDynamicProperty(DP_Z, z);
  player.setDynamicProperty(DP_DIM, dimId);
  player.setDynamicProperty(DP_PENDING, true);
});

world.afterEvents.playerSpawn.subscribe((event) => {
  if (event.initialSpawn) return;
  const player = event.player;

  if (player.getDynamicProperty(DP_PENDING) !== true) return;
  player.setDynamicProperty(DP_PENDING, false);

  giveDeathLoot(player);

  const x = player.getDynamicProperty(DP_X);
  const y = player.getDynamicProperty(DP_Y);
  const z = player.getDynamicProperty(DP_Z);
  const dimId = player.getDynamicProperty(DP_DIM);
  if (typeof x === "number" && typeof y === "number" && typeof z === "number") {
    player.sendMessage(
      `§7Last death location: §e${formatDim(String(dimId))}§7 §aX: ${x}, Y: ${y}, Z: ${z}§7`
    );
  }
});
