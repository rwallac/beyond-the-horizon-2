// priority: 5

/**
 * @file Ars Nouveau: turret-only casting.
 *
 * Players cannot cast Ars spells themselves (spell books, wands, bows, swords, Reactive gear, horns).
 * Turrets, runes, mobs and rituals are untouched, and spell books can still write spells to parchment.
 * Iron's Spells is a separate system and is not affected.
 *
 * Gear that only exists for hand casting is also removed: recipes in recipes/remove.js, JEI entries in
 * recipe_viewer/remove_item.js and spell arrows in loot_tables/remove.js. The checks below still cover any
 * that already exist in a world. Reactive I needs a barrier (data/ars_nouveau/recipe/reactive_1.json) instead
 * of being removed, because the Ars guide book crashes on that page if the recipe is missing.
 */
if (Platform.isLoaded('ars_nouveau')) {
  // Items a player may still cast from. Remove the tome to block loot tomes too.
  const ARS_ALLOWED_TOOLS = ['ars_nouveau:caster_tome'];

  // Blocks that cast on their own. A rune can credit its owner as the caster, so this must be checked.
  const ARS_BLOCK_CASTERS = ['turret', 'rune'];

  const $SpellCastEvent = Java.loadClass('com.hollingsworth.arsnouveau.api.event.SpellCastEvent');
  const $SpellResolvePre = Java.loadClass('com.hollingsworth.arsnouveau.api.event.SpellResolveEvent$Pre');
  const $Player = Java.loadClass('net.minecraft.world.entity.player.Player');
  const $FakePlayer = Java.loadClass('net.neoforged.neoforge.common.util.FakePlayer');

  const isHandCast = (caster, context) => {
    if (!(caster instanceof $Player) || caster instanceof $FakePlayer) return false;
    if (ARS_BLOCK_CASTERS.includes(String(context.getCaster().getCasterType().id))) return false;
    return !ARS_ALLOWED_TOOLS.includes(String(context.getCasterTool().id));
  };

  // Normal casts: stopped before any mana is spent.
  NativeEvents.onEvent($SpellCastEvent, event => {
    if (!isHandCast(event.getEntity(), event.context)) return;
    event.setCanceled(true);
    event.getEntity().displayClientMessage(Text.translate('bth.chat.ars_turret_only'), true);
  });

  // Spell bows and the spell horn skip the event above, so their effects are stopped here.
  // They still use up mana.
  NativeEvents.onEvent($SpellResolvePre, event => {
    if (isHandCast(event.shooter, event.context)) event.setCanceled(true);
  });
}
