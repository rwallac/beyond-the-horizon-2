// priority: 10

/**
 * @file Loot table removal for Beyond the Horizon.
 */

LootJS.modifiers((event) => {
  // Chalk mod adds a lot of unstackable loot. Remove all and add back sparsely.
  event.removeGlobalModifiers("@chalk");

  // Remove all things waystone from all loot
  event.removeGlobalModifiers("@waystones");

  // Remove all plushies from loot chests
  event.removeGlobalModifiers("@perfectplushieapi");
  event.removeGlobalModifiers("@plushie_buddies");
  event.removeGlobalModifiers("@plushies");

  // Spell arrows only work with the spell bow, which is removed (see ars_turret_only.js)
  event
    .addTableModifier(/.*/)
    .removeLoot('ars_nouveau:amplify_arrow')
    .removeLoot('ars_nouveau:pierce_arrow')
    .removeLoot('ars_nouveau:split_arrow');

});
