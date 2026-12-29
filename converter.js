(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.FengusPackConverter = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const DEF_LINES = `armor/chain_1.png=armor.chain_1
armor/chain_2.png=armor.chain_2
armor/diamond_1.png=armor.diamond_1
armor/diamond_2.png=armor.diamond_2
armor/gold_1.png=armor.gold_1
armor/gold_2.png=armor.gold_2
armor/iron_1.png=armor.iron_1
armor/iron_2.png=armor.iron_2
armor/leather_1.tga=armor.leather_1
armor/leather_2.tga=armor.leather_2
art/kz.png=item.art
blocks.json=block.graphics.meta
blocks/anvil_base.png=block.anvil.base
blocks/anvil_top_damaged_0.png=block.anvil.top.damaged.0
blocks/anvil_top_damaged_1.png=block.anvil.top.damaged.1
blocks/anvil_top_damaged_2.png=block.anvil.top.damaged.2
blocks/beacon.png=block.beacon
blocks/bed_feet_end.png=block.bed.feet.end
blocks/bed_feet_side.png=block.bed.feet.side
blocks/bed_feet_top.png=block.bed.feet.top
blocks/bed_head_end.png=block.bed.head.end
blocks/bed_head_side.png=block.bed.head.side
blocks/bed_head_top.png=block.bed.head.top
blocks/bedrock.png=block.bedrock
blocks/beetroot_stage_0.png=block.beetroot.stage.0
blocks/beetroot_stage_1.png=block.beetroot.stage.1
blocks/beetroot_stage_2.png=block.beetroot.stage.2
blocks/beetroot_stage_3.png=block.beetroot.stage.3
blocks/bookshelf.png=block.bookshelf
blocks/brewing_stand.png=block.brewing.stand
blocks/brewing_stand_base.png=block.brewing.stand.base
blocks/brick.png=block.brick
blocks/build_allow.png=block.build.allow
blocks/build_deny.png=block.build.deny
blocks/cactus_bottom.tga=block.cactus.bottom
blocks/cactus_side.tga=block.cactus.side
blocks/cactus_top.tga=block.cactus.top
blocks/cake_bottom.png=block.cake.bottom
blocks/cake_inner.png=block.cake.inner
blocks/cake_side.png=block.cake.side
blocks/cake_top.png=block.cake.top
blocks/camera_back.png=block.camera.back
blocks/camera_front.png=block.camera.front
blocks/camera_side.png=block.camera.side
blocks/camera_top.png=block.camera.top
blocks/carried_waterlily.png=block.carried.waterlily
blocks/carrots_stage_0.png=block.carrots.stage.0
blocks/carrots_stage_1.png=block.carrots.stage.1
blocks/carrots_stage_2.png=block.carrots.stage.2
blocks/carrots_stage_3.png=block.carrots.stage.3
blocks/cauldron_bottom.png=block.cauldron.bottom
blocks/cauldron_inner.png=block.cauldron.inner
blocks/cauldron_side.png=block.cauldron.side
blocks/cauldron_top.png=block.cauldron.top
blocks/cauldron_water.png=block.cauldron.water
blocks/chest_front.png=block.chest.front
blocks/chest_side.png=block.chest.side
blocks/chest_top.png=block.chest.top
blocks/clay.png=block.clay
blocks/coal_block.png=block.coal.block
blocks/coal_ore.png=block.coal.ore
blocks/cobblestone.png=block.cobblestone
blocks/cobblestone_mossy.png=block.cobblestone.mossy
blocks/cocoa_stage_0.png=block.cocoa.stage.0
blocks/cocoa_stage_1.png=block.cocoa.stage.1
blocks/cocoa_stage_2.png=block.cocoa.stage.2
blocks/command_block.png=block.command.block
blocks/comparator_off.png=block.comparator.off
blocks/comparator_on.png=block.comparator.on
blocks/crafting_table_front.png=block.crafting.table.front
blocks/crafting_table_side.png=block.crafting.table.side
blocks/crafting_table_top.png=block.crafting.table.top
blocks/daylight_detector_inverted_top.png=block.daylight.detector.inverted.top
blocks/daylight_detector_side.png=block.daylight.detector.side
blocks/daylight_detector_top.png=block.daylight.detector.top
blocks/deadbush.png=block.deadbush
blocks/destroy_stage_0.png=block.destroy.stage.0
blocks/destroy_stage_1.png=block.destroy.stage.1
blocks/destroy_stage_2.png=block.destroy.stage.2
blocks/destroy_stage_3.png=block.destroy.stage.3
blocks/destroy_stage_4.png=block.destroy.stage.4
blocks/destroy_stage_5.png=block.destroy.stage.5
blocks/destroy_stage_6.png=block.destroy.stage.6
blocks/destroy_stage_7.png=block.destroy.stage.7
blocks/destroy_stage_8.png=block.destroy.stage.8
blocks/destroy_stage_9.png=block.destroy.stage.9
blocks/diamond_block.png=block.diamond.block
blocks/diamond_ore.png=block.diamond.ore
blocks/dirt.png=block.dirt
blocks/dirt_podzol_side.png=block.dirt.podzol.side
blocks/dirt_podzol_top.png=block.dirt.podzol.top
blocks/dispenser_front_horizontal.png=block.dispenser.front.horizontal
blocks/dispenser_front_vertical.png=block.dispenser.front.vertical
blocks/door_acacia_lower.png=block.door.acacia.lower
blocks/door_acacia_upper.png=block.door.acacia.upper
blocks/door_birch_lower.png=block.door.birch.lower
blocks/door_birch_upper.png=block.door.birch.upper
blocks/door_dark_oak_lower.png=block.door.dark.oak.lower
blocks/door_dark_oak_upper.png=block.door.dark.oak.upper
blocks/door_iron_lower.png=block.door.iron.lower
blocks/door_iron_upper.png=block.door.iron.upper
blocks/door_jungle_lower.png=block.door.jungle.lower
blocks/door_jungle_upper.png=block.door.jungle.upper
blocks/door_spruce_lower.png=block.door.spruce.lower
blocks/door_spruce_upper.png=block.door.spruce.upper
blocks/door_wood_lower.png=block.door.wood.lower
blocks/door_wood_upper.png=block.door.wood.upper
blocks/double_plant_fern_bottom.tga=block.double.plant.fern.bottom
blocks/double_plant_fern_carried.png=block.double.plant.fern.carried
blocks/double_plant_fern_top.tga=block.double.plant.fern.top
blocks/double_plant_grass_bottom.tga=block.double.plant.grass.bottom
blocks/double_plant_grass_carried.png=block.double.plant.grass.carried
blocks/double_plant_grass_top.tga=block.double.plant.grass.top
blocks/double_plant_paeonia_bottom.png=block.double.plant.paeonia.bottom
blocks/double_plant_paeonia_top.png=block.double.plant.paeonia.top
blocks/double_plant_rose_bottom.png=block.double.plant.rose.bottom
blocks/double_plant_rose_top.png=block.double.plant.rose.top
blocks/double_plant_sunflower_back.png=block.double.plant.sunflower.back
blocks/double_plant_sunflower_bottom.png=block.double.plant.sunflower.bottom
blocks/double_plant_sunflower_front.png=block.double.plant.sunflower.front
blocks/double_plant_sunflower_top.png=block.double.plant.sunflower.top
blocks/double_plant_syringa_bottom.tga=block.double.plant.syringa.bottom
blocks/double_plant_syringa_top.tga=block.double.plant.syringa.top
blocks/dragon_egg.png=block.dragon.egg
blocks/dropper_front_horizontal.png=block.dropper.front.horizontal
blocks/dropper_front_vertical.png=block.dropper.front.vertical
blocks/emerald_block.png=block.emerald.block
blocks/emerald_ore.png=block.emerald.ore
blocks/enchanting_table_bottom.png=block.enchanting.table.bottom
blocks/enchanting_table_side.png=block.enchanting.table.side
blocks/enchanting_table_top.png=block.enchanting.table.top
blocks/end_stone.png=block.end.stone
blocks/endframe_eye.png=block.endframe.eye
blocks/endframe_side.png=block.endframe.side
blocks/endframe_top.png=block.endframe.top
blocks/farmland_dry.png=block.farmland.dry
blocks/farmland_wet.png=block.farmland.wet
blocks/fern.tga=block.fern
blocks/fern_carried.tga=block.fern.carried
blocks/fire_0.png=block.fire.0
blocks/fire_1.png=block.fire.1
blocks/fire_layer_0.png=block.fire.layer.0
blocks/fire_layer_1.png=block.fire.layer.1
blocks/flower_allium.png=block.flower.allium
blocks/flower_blue_orchid.png=block.flower.blue.orchid
blocks/flower_dandelion.png=block.flower.dandelion
blocks/flower_houstonia.png=block.flower.houstonia
blocks/flower_oxeye_daisy.png=block.flower.oxeye.daisy
blocks/flower_paeonia.png=block.flower.paeonia
blocks/flower_pot.png=block.flower.pot
blocks/flower_rose.png=block.flower.rose
blocks/flower_rose_blue.png=block.flower.rose.blue
blocks/flower_tulip_orange.png=block.flower.tulip.orange
blocks/flower_tulip_pink.png=block.flower.tulip.pink
blocks/flower_tulip_red.png=block.flower.tulip.red
blocks/flower_tulip_white.png=block.flower.tulip.white
blocks/furnace_front_off.png=block.furnace.front.off
blocks/furnace_front_on.png=block.furnace.front.on
blocks/furnace_side.png=block.furnace.side
blocks/furnace_top.png=block.furnace.top
blocks/glass.png=block.glass
blocks/glass_pane_top.png=block.glass.pane.top
blocks/glowing_obsidian.png=block.glowing.obsidian
blocks/glowstone.png=block.glowstone
blocks/gold_block.png=block.gold.block
blocks/gold_ore.png=block.gold.ore
blocks/grass_carried.png=block.grass.carried
blocks/grass_path_side.png=block.grass.path.side
blocks/grass_path_top.png=block.grass.path.top
blocks/grass_side.tga=block.grass.side
blocks/grass_side_carried.png=block.grass.side.carried
blocks/grass_side_snowed.tga=block.grass.side.snowed
blocks/grass_top.png=block.grass.top
blocks/gravel.png=block.gravel
blocks/hardened_clay.png=block.hardened.clay
blocks/hardened_clay_stained_black.png=block.hardened.clay.stained.black
blocks/hardened_clay_stained_blue.png=block.hardened.clay.stained.blue
blocks/hardened_clay_stained_brown.png=block.hardened.clay.stained.brown
blocks/hardened_clay_stained_cyan.png=block.hardened.clay.stained.cyan
blocks/hardened_clay_stained_gray.png=block.hardened.clay.stained.gray
blocks/hardened_clay_stained_green.png=block.hardened.clay.stained.green
blocks/hardened_clay_stained_light_blue.png=block.hardened.clay.stained.light.blue
blocks/hardened_clay_stained_lime.png=block.hardened.clay.stained.lime
blocks/hardened_clay_stained_magenta.png=block.hardened.clay.stained.magenta
blocks/hardened_clay_stained_orange.png=block.hardened.clay.stained.orange
blocks/hardened_clay_stained_pink.png=block.hardened.clay.stained.pink
blocks/hardened_clay_stained_purple.png=block.hardened.clay.stained.purple
blocks/hardened_clay_stained_red.png=block.hardened.clay.stained.red
blocks/hardened_clay_stained_silver.png=block.hardened.clay.stained.silver
blocks/hardened_clay_stained_white.png=block.hardened.clay.stained.white
blocks/hardened_clay_stained_yellow.png=block.hardened.clay.stained.yellow
blocks/hay_block_side.png=block.hay.block.side
blocks/hay_block_top.png=block.hay.block.top
blocks/hopper_inside.png=block.hopper.inside
blocks/hopper_outside.png=block.hopper.outside
blocks/hopper_top.png=block.hopper.top
blocks/ice.png=block.ice
blocks/ice_packed.png=block.ice.packed
blocks/iron_bars.png=block.iron.bars
blocks/iron_block.png=block.iron.block
blocks/iron_ore.png=block.iron.ore
blocks/iron_trapdoor.png=block.iron.trapdoor
blocks/itemframe_background.png=block.itemframe.background
blocks/jukebox_side.png=block.jukebox.side
blocks/jukebox_top.png=block.jukebox.top
blocks/ladder.png=block.ladder
blocks/lapis_block.png=block.lapis.block
blocks/lapis_ore.png=block.lapis.ore
blocks/lava.png=block.lava
blocks/leaves_acacia.tga=block.leaves.acacia
blocks/leaves_acacia_carried.tga=block.leaves.acacia.carried
blocks/leaves_acacia_opaque.png=block.leaves.acacia.opaque
blocks/leaves_big_oak.tga=block.leaves.big.oak
blocks/leaves_big_oak_carried.tga=block.leaves.big.oak.carried
blocks/leaves_big_oak_opaque.png=block.leaves.big.oak.opaque
blocks/leaves_birch.tga=block.leaves.birch
blocks/leaves_birch_carried.tga=block.leaves.birch.carried
blocks/leaves_birch_opaque.png=block.leaves.birch.opaque
blocks/leaves_jungle.tga=block.leaves.jungle
blocks/leaves_jungle_carried.tga=block.leaves.jungle.carried
blocks/leaves_jungle_opaque.png=block.leaves.jungle.opaque
blocks/leaves_oak.tga=block.leaves.oak
blocks/leaves_oak_carried.tga=block.leaves.oak.carried
blocks/leaves_oak_opaque.png=block.leaves.oak.opaque
blocks/leaves_spruce.tga=block.leaves.spruce
blocks/leaves_spruce_carried.tga=block.leaves.spruce.carried
blocks/leaves_spruce_opaque.png=block.leaves.spruce.opaque
blocks/lever.png=block.lever
blocks/log_acacia.png=block.log.acacia
blocks/log_acacia_top.png=block.log.acacia.top
blocks/log_big_oak.png=block.log.big.oak
blocks/log_big_oak_top.png=block.log.big.oak.top
blocks/log_birch.png=block.log.birch
blocks/log_birch_top.png=block.log.birch.top
blocks/log_jungle.png=block.log.jungle
blocks/log_jungle_top.png=block.log.jungle.top
blocks/log_oak.png=block.log.oak
blocks/log_oak_top.png=block.log.oak.top
blocks/log_spruce.png=block.log.spruce
blocks/log_spruce_top.png=block.log.spruce.top
blocks/melon_side.png=block.melon.side
blocks/melon_stem_connected.png=block.melon.stem.connected
blocks/melon_stem_disconnected.png=block.melon.stem.disconnected
blocks/melon_top.png=block.melon.top
blocks/missing_tile.png=block.missing.tile
blocks/mob_spawner.png=block.mob.spawner
blocks/mushroom_block_inside.png=block.mushroom.block.inside
blocks/mushroom_block_skin_brown.png=block.mushroom.block.skin.brown
blocks/mushroom_block_skin_red.png=block.mushroom.block.skin.red
blocks/mushroom_block_skin_stem.png=block.mushroom.block.skin.stem
blocks/mushroom_brown.png=block.mushroom.brown
blocks/mushroom_red.png=block.mushroom.red
blocks/mycelium_side.png=block.mycelium.side
blocks/mycelium_top.png=block.mycelium.top
blocks/nether_brick.png=block.nether.brick
blocks/nether_wart_stage_0.png=block.nether.wart.stage.0
blocks/nether_wart_stage_1.png=block.nether.wart.stage.1
blocks/nether_wart_stage_2.png=block.nether.wart.stage.2
blocks/netherrack.png=block.netherrack
blocks/noteblock.png=block.noteblock
blocks/observer_back.png=block.observer.back
blocks/observer_front.png=block.observer.front
blocks/observer_side.png=block.observer.side
blocks/observer_top.png=block.observer.top
blocks/obsidian.png=block.obsidian
blocks/piston_bottom.png=block.piston.bottom
blocks/piston_inner.png=block.piston.inner
blocks/piston_side.png=block.piston.side
blocks/piston_top_normal.png=block.piston.top.normal
blocks/piston_top_sticky.png=block.piston.top.sticky
blocks/planks_acacia.png=block.planks.acacia
blocks/planks_big_oak.png=block.planks.big.oak
blocks/planks_birch.png=block.planks.birch
blocks/planks_jungle.png=block.planks.jungle
blocks/planks_oak.png=block.planks.oak
blocks/planks_spruce.png=block.planks.spruce
blocks/portal.png=block.portal
blocks/potatoes_stage_0.png=block.potatoes.stage.0
blocks/potatoes_stage_1.png=block.potatoes.stage.1
blocks/potatoes_stage_2.png=block.potatoes.stage.2
blocks/potatoes_stage_3.png=block.potatoes.stage.3
blocks/pumpkin_face_off.png=block.pumpkin.face.off
blocks/pumpkin_face_on.png=block.pumpkin.face.on
blocks/pumpkin_side.png=block.pumpkin.side
blocks/pumpkin_stem_connected.png=block.pumpkin.stem.connected
blocks/pumpkin_stem_disconnected.png=block.pumpkin.stem.disconnected
blocks/pumpkin_top.png=block.pumpkin.top
blocks/quartz_block_bottom.png=block.quartz.block.bottom
blocks/quartz_block_chiseled.png=block.quartz.block.chiseled
blocks/quartz_block_chiseled_top.png=block.quartz.block.chiseled.top
blocks/quartz_block_lines.png=block.quartz.block.lines
blocks/quartz_block_lines_top.png=block.quartz.block.lines.top
blocks/quartz_block_side.png=block.quartz.block.side
blocks/quartz_block_top.png=block.quartz.block.top
blocks/quartz_ore.png=block.quartz.ore
blocks/rail_activator.png=block.rail.activator
blocks/rail_activator_powered.png=block.rail.activator.powered
blocks/rail_detector.png=block.rail.detector
blocks/rail_detector_powered.png=block.rail.detector.powered
blocks/rail_golden.png=block.rail.golden
blocks/rail_golden_powered.png=block.rail.golden.powered
blocks/rail_normal.png=block.rail.normal
blocks/rail_normal_turned.png=block.rail.normal.turned
blocks/reactor_core_stage_0.png=block.reactor.core.stage.0
blocks/reactor_core_stage_1.png=block.reactor.core.stage.1
blocks/reactor_core_stage_2.png=block.reactor.core.stage.2
blocks/red_sand.png=block.red.sand
blocks/red_sandstone_bottom.png=block.red.sandstone.bottom
blocks/red_sandstone_carved.png=block.red.sandstone.carved
blocks/red_sandstone_normal.png=block.red.sandstone.normal
blocks/red_sandstone_smooth.png=block.red.sandstone.smooth
blocks/red_sandstone_top.png=block.red.sandstone.top
blocks/redstone_block.png=block.redstone.block
blocks/redstone_dust_cross.png=block.redstone.dust.cross
blocks/redstone_dust_line.png=block.redstone.dust.line
blocks/redstone_lamp_off.png=block.redstone.lamp.off
blocks/redstone_lamp_on.png=block.redstone.lamp.on
blocks/redstone_ore.png=block.redstone.ore
blocks/redstone_torch_off.png=block.redstone.torch.off
blocks/redstone_torch_on.png=block.redstone.torch.on
blocks/reeds.tga=block.reeds
blocks/repeater_off.png=block.repeater.off
blocks/repeater_on.png=block.repeater.on
blocks/sand.png=block.sand
blocks/sandstone_bottom.png=block.sandstone.bottom
blocks/sandstone_carved.png=block.sandstone.carved
blocks/sandstone_normal.png=block.sandstone.normal
blocks/sandstone_smooth.png=block.sandstone.smooth
blocks/sandstone_top.png=block.sandstone.top
blocks/sapling_acacia.png=block.sapling.acacia
blocks/sapling_birch.png=block.sapling.birch
blocks/sapling_jungle.png=block.sapling.jungle
blocks/sapling_oak.png=block.sapling.oak
blocks/sapling_roofed_oak.png=block.sapling.roofed.oak
blocks/sapling_spruce.png=block.sapling.spruce
blocks/sea_lantern.png=block.sea.lantern
blocks/slime.png=block.slime
blocks/snow.png=block.snow
blocks/soul_sand.png=block.soul.sand
blocks/sponge.png=block.sponge
blocks/stone.png=block.stone
blocks/stone_andesite.png=block.stone.andesite
blocks/stone_andesite_smooth.png=block.stone.andesite.smooth
blocks/stone_diorite.png=block.stone.diorite
blocks/stone_diorite_smooth.png=block.stone.diorite.smooth
blocks/stone_granite.png=block.stone.granite
blocks/stone_granite_smooth.png=block.stone.granite.smooth
blocks/stone_slab_side.png=block.stone.slab.side
blocks/stone_slab_top.png=block.stone.slab.top
blocks/stonebrick.png=block.stonebrick
blocks/stonebrick_carved.png=block.stonebrick.carved
blocks/stonebrick_cracked.png=block.stonebrick.cracked
blocks/stonebrick_mossy.png=block.stonebrick.mossy
blocks/stonecutter_bottom.png=block.stonecutter.bottom
blocks/stonecutter_other_side.png=block.stonecutter.other.side
blocks/stonecutter_side.png=block.stonecutter.side
blocks/stonecutter_top.png=block.stonecutter.top
blocks/tallgrass.tga=block.tallgrass
blocks/tallgrass_carried.tga=block.tallgrass.carried
blocks/tnt_bottom.png=block.tnt.bottom
blocks/tnt_side.png=block.tnt.side
blocks/tnt_top.png=block.tnt.top
blocks/torch_on.png=block.torch.on
blocks/trapdoor.png=block.trapdoor
blocks/trip_wire.png=block.trip.wire
blocks/trip_wire_source.png=block.trip.wire.source
blocks/vine.png=block.vine
blocks/vine_carried.png=block.vine.carried
blocks/water.png=block.water
blocks/waterlily.png=block.waterlily
blocks/web.png=block.web
blocks/wheat_stage_0.png=block.wheat.stage.0
blocks/wheat_stage_1.png=block.wheat.stage.1
blocks/wheat_stage_2.png=block.wheat.stage.2
blocks/wheat_stage_3.png=block.wheat.stage.3
blocks/wheat_stage_4.png=block.wheat.stage.4
blocks/wheat_stage_5.png=block.wheat.stage.5
blocks/wheat_stage_6.png=block.wheat.stage.6
blocks/wheat_stage_7.png=block.wheat.stage.7
blocks/wool_colored_black.png=block.wool.colored.black
blocks/wool_colored_blue.png=block.wool.colored.blue
blocks/wool_colored_brown.png=block.wool.colored.brown
blocks/wool_colored_cyan.png=block.wool.colored.cyan
blocks/wool_colored_gray.png=block.wool.colored.gray
blocks/wool_colored_green.png=block.wool.colored.green
blocks/wool_colored_light_blue.png=block.wool.colored.light.blue
blocks/wool_colored_lime.png=block.wool.colored.lime
blocks/wool_colored_magenta.png=block.wool.colored.magenta
blocks/wool_colored_orange.png=block.wool.colored.orange
blocks/wool_colored_pink.png=block.wool.colored.pink
blocks/wool_colored_purple.png=block.wool.colored.purple
blocks/wool_colored_red.png=block.wool.colored.red
blocks/wool_colored_silver.png=block.wool.colored.silver
blocks/wool_colored_white.png=block.wool.colored.white
blocks/wool_colored_yellow.png=block.wool.colored.yellow
cauldron_still.png=atlas.water.cauldron
compass-atlas.png=atlas.compass
entity/boat/boat_acacia.png=entity.boat.acacia
entity/boat/boat_birch.png=entity.boat.birch
entity/boat/boat_darkoak.png=entity.boat.darkoak
entity/boat/boat_jungle.png=entity.boat.jungle
entity/boat/boat_oak.png=entity.boat.oak
entity/boat/boat_spruce.png=entity.boat.spruce
entity/enchanting_table_book.png=enchanting_table.book
entity/enchanting_table_book_shadow.png=enchanting_table.book_shadow
entity/experience_orb.png=experience_orb
entity/fishhook.png=entity.fishhook
entity/lead_knot.png=entity.lead.knot
entity/lead_rope.png=entity.lead.rope
entity/minecart.png=entity.minecart
entity/pistonarm/pistonarm.png=entity.piston.arm
entity/pistonarm/pistonarmsticky.png=entity.piston.arm.sticky
environment/clouds.png=sky.clouds
environment/destroy_stage_0.png=destroy.stage0
environment/destroy_stage_1.png=destroy.stage1
environment/destroy_stage_2.png=destroy.stage2
environment/destroy_stage_3.png=destroy.stage3
environment/destroy_stage_4.png=destroy.stage4
environment/destroy_stage_5.png=destroy.stage5
environment/destroy_stage_6.png=destroy.stage6
environment/destroy_stage_7.png=destroy.stage7
environment/destroy_stage_8.png=destroy.stage8
environment/destroy_stage_9.png=destroy.stage9
environment/moon_phases.png=sky.moon
environment/rain.png=sky.rain
environment/snow.png=sky.snow
environment/sun.png=sky.sun
environment/weather.png=sky.weather
fire_atlas.png=atlas.fire
gui/background.png=gui.background
gui/background/panorama_0.png=background.panorama.0
gui/background/panorama_1.png=background.panorama.1
gui/background/panorama_2.png=background.panorama.2
gui/background/panorama_3.png=background.panorama.3
gui/background/panorama_4.png=background.panorama.4
gui/background/panorama_5.png=background.panorama.5
gui/background/panorama_overlay.png=gui.background.panorama.overlay
gui/bg32.png=gui.bg32
gui/book.png=gui.book
gui/default_world.png=gui.default.world
gui/enchanting_table.png=gui.enchanting.table
gui/greyborder.png=gui.grey.border
gui/gui.png=gui.gui
gui/gui2.png=gui.gui2
gui/icons.png=gui.icons
gui/newgui/addserver.png=gui.newgui.add.server
gui/newgui/anvil-arrow.png=gui.newgui.anvil.arrow
gui/newgui/anvil-crossout.png=gui.newgui.anvil.crossout
gui/newgui/anvil-hammer.png=gui.newgui.anvil.hammer
gui/newgui/anvil-plus.png=gui.newgui.anvil.plus
gui/newgui/arrow.png=gui.newgui.arrow
gui/newgui/arrow_large.png=gui.newgui.arrow.large
gui/newgui/arrowleft.png=gui.newgui.arrow.left
gui/newgui/arrowright.png=gui.newgui.arrow.right
gui/newgui/banners.png=gui.newgui.banners
gui/newgui/bannerstransparent.png=gui.newgui.banners.transparent
gui/newgui/black.png=gui.newgui.black
gui/newgui/buttonnew.png=gui.newgui.button.new
gui/newgui/buttons/border/base.png=gui.newgui.buttons.border.base
gui/newgui/buttons/border/basepress.png=gui.newgui.buttons.border.base.press
gui/newgui/buttons/border/hover.png=gui.newgui.buttons.border.hover
gui/newgui/buttons/border/hoverpress.png=gui.newgui.buttons.border.hover.press
gui/newgui/buttons/borderless/base.png=gui.newgui.buttons.borderless.base
gui/newgui/buttons/borderless/hover.png=gui.newgui.buttons.borderless.hover
gui/newgui/buttons/borderless/hoverpress.png=gui.newgui.buttons.borderless.hover.press
gui/newgui/buttons/checkbox/check.png=gui.newgui.buttons.checkbox.check
gui/newgui/buttons/checkbox/checkbox_checked.png=gui.newgui.buttons.checkbox.checkbox.checked
gui/newgui/buttons/checkbox/checkbox_checked_disabled.png=gui.newgui.buttons.checkbox.checkbox.checked.disabled
gui/newgui/buttons/checkbox/checkbox_checked_hover.png=gui.newgui.buttons.checkbox.checkbox.checked.hover
gui/newgui/buttons/checkbox/checkbox_checked_whiteborder.png=gui.newgui.buttons.checkbox.checkbox.checked.white.border
gui/newgui/buttons/checkbox/checkbox_checked_whiteborder_disabled.png=gui.newgui.buttons.checkbox.checkbox.checked.white.border.disabled
gui/newgui/buttons/checkbox/checkbox_filled.png=gui.newgui.buttons.checkbox.checkbox.filled2
gui/newgui/buttons/checkbox/checkbox_filled_disabled.png=gui.newgui.buttons.checkbox.checkbox.filled.disabled
gui/newgui/buttons/checkbox/checkbox_filled_hover.png=gui.newgui.buttons.checkbox.checkbox.filled.hover2
gui/newgui/buttons/checkbox/checkbox_filled_whiteborder.png=gui.newgui.buttons.checkbox.checkbox.filled.white.border2
gui/newgui/buttons/checkbox/checkbox_filled_whiteborder_disabled.png=gui.newgui.buttons.checkbox.checkbox.filled.white.border.disabled
gui/newgui/buttons/checkbox/checkbox_unchecked.png=gui.newgui.buttons.checkbox.checkbox.unchecked
gui/newgui/buttons/checkbox/checkbox_unchecked_disabled.png=gui.newgui.buttons.checkbox.checkbox.unchecked.disabled
gui/newgui/buttons/checkbox/checkbox_unchecked_hover.png=gui.newgui.buttons.checkbox.checkbox.unchecked.hover
gui/newgui/buttons/checkbox/checkbox_unchecked_whiteborder.png=gui.newgui.buttons.checkbox.checkbox.unchecked.white.border
gui/newgui/buttons/checkbox/checkbox_unchecked_whiteborder_disabled.png=gui.newgui.buttons.checkbox.checkbox.unchecked.white.border.disabled
gui/newgui/buttons/checkbox/checkboxfilled.png=gui.newgui.buttons.checkbox.checkbox.filled
gui/newgui/buttons/checkbox/checkboxfilled_hover.png=gui.newgui.buttons.checkbox.checkbox.filled.hover
gui/newgui/buttons/checkbox/checkboxfilledwhiteborder.png=gui.newgui.buttons.checkbox.checkbox.filled.white.border
gui/newgui/buttons/checkbox/checkboxfilledyellow.png=gui.newgui.buttons.checkbox.checkbox.filled.yellow
gui/newgui/buttons/checkbox/checkboxfilledyellow_whiteborder.png=gui.newgui.buttons.checkbox.checkbox.filled.yellow.white.border
gui/newgui/buttons/checkbox/checkboxunfilled.png=gui.newgui.buttons.checkbox.checkbox.un.filled
gui/newgui/buttons/checkbox/checkboxunfilled_hover.png=gui.newgui.buttons.checkbox.checkbox.un.filled.hover
gui/newgui/buttons/checkbox/checkboxunfilled_whiteborder.png=gui.newgui.buttons.checkbox.checkbox.un.filled.white.border
gui/newgui/buttonwithborder.png=gui.newgui.button.with.border
gui/newgui/buttonwithborderhover.png=gui.newgui.button.with.border.hover
gui/newgui/buttonwithborderpressed.png=gui.newgui.button.with.border.pressed
gui/newgui/buttonwithborderpressednohover.png=gui.newgui.button.with.border.pressed.no.hover
gui/newgui/check1.png=gui.newgui.check1
gui/newgui/check2.png=gui.newgui.check2
gui/newgui/chevron_left.png=gui.newgui.chevron.left
gui/newgui/chevron_right.png=gui.newgui.chevron.right
gui/newgui/classic-button-hover.png=gui.newgui.classic.button.hover
gui/newgui/classic-button-pressed.png=gui.newgui.classic.button.pressed
gui/newgui/classic-button.png=gui.newgui.classic.button
gui/newgui/clouds.png=gui.newgui.clouds
gui/newgui/darkbuttonnostroke.png=gui.newgui.dark.button.no.stroke
gui/newgui/darkbuttonstroke.png=gui.newgui.dark.button.stroke
gui/newgui/darkbuttonthin.png=gui.newgui.dark.button.thin
gui/newgui/dialog-background-atlas.png=gui.newgui.dialog.background.atlas
gui/newgui/disabledbutton.png=gui.newgui.disabled.button
gui/newgui/dot1.png=gui.newgui.dot1
gui/newgui/dot2.png=gui.newgui.dot2
gui/newgui/dot3.png=gui.newgui.dot3
gui/newgui/double_side_transparent.png=gui.newgui.double.side.transparent
gui/newgui/downarrow.png=gui.newgui.down.arrow
gui/newgui/editicon.png=gui.newgui.edit.icon
gui/newgui/empty_armor_slot_boots.png=gui.newgui.empty.armor.slot.boots
gui/newgui/empty_armor_slot_chestplate.png=gui.newgui.empty.armor.slot.chestplate
gui/newgui/empty_armor_slot_helmet.png=gui.newgui.empty.armor.slot.helmet
gui/newgui/empty_armor_slot_leggings.png=gui.newgui.empty.armor.slot.leggings
gui/newgui/empty_horse_slot_armor.png=gui.newgui.empty.horse.slot.armor
gui/newgui/empty_horse_slot_saddle.png=gui.newgui.empty.horse.slot.saddle
gui/newgui/focusborder.png=gui.newgui.focus.border
gui/newgui/friends.png=gui.newgui.friends
gui/newgui/friendsdiversity.png=gui.newgui.friends.diversity
gui/newgui/friendsicon.png=gui.newgui.friends.icon
gui/newgui/gamerpic.png=gui.newgui.gamerpic
gui/newgui/gray.png=gui.newgui.gray
gui/newgui/grey.png=gui.newgui.grey
gui/newgui/hangar.png=gui.newgui.hangar
gui/newgui/import.png=gui.newgui.import
gui/newgui/indent.png=gui.newgui.indent
gui/newgui/invite_base.png=gui.newgui.invite.base
gui/newgui/invite_hover.png=gui.newgui.invite.hover
gui/newgui/invite_pressed.png=gui.newgui.invite.pressed
gui/newgui/language16.png=gui.newgui.language16
gui/newgui/language18.png=gui.newgui.language18
gui/newgui/leftarrow.png=gui.newgui.left.arrow
gui/newgui/lefttabfront.png=gui.newgui.left.tab.front
gui/newgui/legacybanner.png=gui.newgui.legacybanner
gui/newgui/loading_bar.png=gui.newgui.loading.bar
gui/newgui/local.png=gui.newgui.local
gui/newgui/lock.png=gui.newgui.lock
gui/newgui/mainbanners.png=gui.newgui.main.banners
gui/newgui/mainbannershover.png=gui.newgui.main.banners.hover
gui/newgui/middletabfront.png=gui.newgui.middle.tab.front
gui/newgui/minus.png=gui.newgui.minus
gui/newgui/newtouchscrollbox.png=gui.newgui.new.touch.scroll.box
gui/newgui/normalbuttonnostroke.png=gui.newgui.normal.button.no.stroke
gui/newgui/normalbuttonstroke.png=gui.newgui.normal.button.stroke
gui/newgui/normalbuttonthin.png=gui.newgui.normal.button.thin
gui/newgui/normalbuttonthinstroke.png=gui.newgui.normal.button.thin.stroke
gui/newgui/offline.png=gui.newgui.offline
gui/newgui/offlinelight.png=gui.newgui.offline.light
gui/newgui/online.png=gui.newgui.online
gui/newgui/onlinelight.png=gui.newgui.online.light
gui/newgui/play_screen/darkbuttonthinstroke1.png=gui.newgui.play.screen.dark.button.thin.stroke1
gui/newgui/play_screen/hoverbuttonthinnewbevel.png=gui.newgui.play.screen.hover.button.thin.new.bevel
gui/newgui/play_screen/hoverbuttonthinnewbevel2.png=gui.newgui.play.screen.hover.button.thin.new.bevel2
gui/newgui/play_screen/hoverbuttonthinnewbevel3.png=gui.newgui.play.screen.hover.button.thin.new.bevel3
gui/newgui/play_screen/hoverbuttonthinnewbevel4.png=gui.newgui.play.screen.hover.button.thin.new.bevel4
gui/newgui/play_screen/hoverbuttonthinstroke.png=gui.newgui.play.screen.hover.button.thin.stroke
gui/newgui/play_screen/indent2.png=gui.newgui.play.screen.indent2
gui/newgui/play_screen/lefttabfront.png=gui.newgui.play.screen.left.tab.front
gui/newgui/play_screen/middletabfront.png=gui.newgui.play.screen.middle.tab.front
gui/newgui/play_screen/normalbuttonstroke.png=gui.newgui.play.screen.normal.button.stroke
gui/newgui/play_screen/normalbuttonthinnewbevel.png=gui.newgui.play.screen.normal.button.thin.new.bevel
gui/newgui/play_screen/pressedbuttonthinstroke.png=gui.newgui.play.screen.pressed.button.thin.stroke
gui/newgui/play_screen/righttabfront.png=gui.newgui.play.screen.right.tab.front
gui/newgui/play_screen/tabbackdarker.png=gui.newgui.play.screen.tab.back.darker
gui/newgui/play_screen/tabfront.png=gui.newgui.play.screen.tab.front
gui/newgui/plus.png=gui.newgui.plus
gui/newgui/propeller2.png=gui.newgui.propeller2
gui/newgui/realms_green_check.png=gui.newgui.r.green.check
gui/newgui/realms_red_x.png=gui.newgui.big.red.x
gui/newgui/realms_toggle_off.png=gui.newgui.r.toggle.off
gui/newgui/realms_toggle_on.png=gui.newgui.r.toggle.on
gui/newgui/redx1.png=gui.newgui.red.x.one
gui/newgui/rightarrow.png=gui.newgui.right.arrow
gui/newgui/righttabfront.png=gui.newgui.right.tab.front
gui/newgui/scrollbox.png=gui.newgui.scroll.box
gui/newgui/scrollgutter.png=gui.newgui.scroll.gutter
gui/newgui/scrollgutterwithbg.png=gui.newgui.scroll.gutter.with.bg
gui/newgui/scrollhandle.png=gui.newgui.scroll.handle
gui/newgui/scrollrail.png=gui.newgui.scroll.rail
gui/newgui/server.png=gui.newgui.server
gui/newgui/settings/glyph_atlas.png=gui.newgui.settings.glyph.atlas
gui/newgui/settings/text_label_box.png=gui.newgui.settings.text.label.box
gui/newgui/tabback.png=gui.newgui.tab.back
gui/newgui/tabbackingame.png=gui.newgui.tab.back.in.game
gui/newgui/tabbackingameleftmost.png=gui.newgui.tab.back.in.game.left.most
gui/newgui/tabfront.png=gui.newgui.tab.front
gui/newgui/tabfrontingame.png=gui.newgui.tab.front.in.game
gui/newgui/tabfrontingameleftmost.png=gui.newgui.tab.front.in.game.left.most
gui/newgui/text_edit_base.png=gui.newgui.text.edit.base
gui/newgui/text_edit_hover.png=gui.newgui.text.edit.hover
gui/newgui/topbar.png=gui.newgui.top.bar
gui/newgui/touchscrollbox.png=gui.newgui.touch.scroll.box
gui/newgui/undo.png=gui.newgui.undo
gui/newgui/undoarrow.png=gui.newgui.undo.arrow
gui/newgui/unlock.png=gui.newgui.un.lock
gui/newgui/uparrow.png=gui.newgui.up.arrow
gui/newgui/white.png=gui.newgui.white
gui/newgui/world.png=gui.newgui.world
gui/newgui/worlddemoscreen.png=gui.newgui.world.demo.screen
gui/newgui/worldsicon.png=gui.newgui.worlds.icon
gui/newgui/wrenches1.png=gui.newgui.wrenches1
gui/newgui/wrenches2.png=gui.newgui.wrenches2
gui/newgui/x.png=gui.newgui.x
gui/newgui/x3_thisonemostlikely.png=gui.newgui.x3.whtie
gui/newgui/xhover.png=gui.newgui.x.hover
gui/newgui/xpress.png=gui.newgui.x.press
gui/newgui/xtab.png=gui.newgui.x.tab
gui/purpleborder.png=gui.purple.border
gui/spritesheet.png=gui.spritesheet
gui/spritesheet2.png=gui.spritesheet2
gui/spritesheet_removeme.png=gui.spritesheet.removeme
gui/title.png=gui.title
gui/titleedu.png=gui.title.edu
gui/titleoriginal.png=gui.title.original
gui/titlevr.png=gui.title.vr
gui/topbar.png=gui.topbar
gui/touchgui.png=gui.touchgui
gui/touchgui2.png=gui.touchgui2
gui/widgets.png=gui.widgets
item/arrows.png=entity.arrow
item/chest/double_normal.png=item.chest.double
item/chest/normal.png=item.chest
item/chest/trapped.png=item.chest.trapped
item/chest/trapped_double.png=item.chest.trapped.double
item/screenshot_frame.png=item.screenshot_frame
item/sign.png=entity.sign
item_texture.json=atlas.items.meta
items/apple.png=item.apple
items/apple_golden.png=item.apple.golden
items/arrow.png=item.arrow
items/bed.png=item.bed
items/beef_cooked.png=item.beef.cooked
items/beef_raw.png=item.beef.raw
items/beetroot.png=item.beetroot
items/beetroot_soup.png=item.beetroot.soup
items/blaze_powder.png=item.blaze.powder
items/blaze_rod.png=item.blaze.rod
items/boat.png=item.boat
items/boat_acacia.png=item.boat.acacia
items/boat_birch.png=item.boat.birch
items/boat_darkoak.png=item.boat.darkoak
items/boat_jungle.png=item.boat.jungle
items/boat_oak.png=item.boat.oak
items/boat_spruce.png=item.boat.spruce
items/bone.png=item.bone
items/book_enchanted.png=item.book.enchanted
items/book_normal.png=item.book.normal
items/book_portfolio.png=item.book.portfolio
items/book_writable.png=item.book.writable
items/book_written.png=item.book.written
items/bow_pulling_0.png=item.bow.pulling.0
items/bow_pulling_1.png=item.bow.pulling.1
items/bow_pulling_2.png=item.bow.pulling.2
items/bow_standby.png=item.bow.standby
items/bowl.png=item.bowl
items/bread.png=item.bread
items/brewing_stand.png=item.brewing.stand
items/brick.png=item.brick
items/bucket_empty.png=item.bucket.empty
items/bucket_lava.png=item.bucket.lava
items/bucket_milk.png=item.bucket.milk
items/bucket_water.png=item.bucket.water
items/cake.png=item.cake
items/camera.png=item.camera
items/carrot.png=item.carrot
items/carrot_golden.png=item.carrot.golden
items/carrot_on_a_stick.png=item.carrot.on.a.stick
items/cauldron.png=item.cauldron
items/chainmail_boots.png=item.chainmail.boots
items/chainmail_chestplate.png=item.chainmail.chestplate
items/chainmail_helmet.png=item.chainmail.helmet
items/chainmail_leggings.png=item.chainmail.leggings
items/charcoal.png=item.charcoal
items/chicken_cooked.png=item.chicken.cooked
items/chicken_raw.png=item.chicken.raw
items/clay_ball.png=item.clay.ball
items/clock_item.png=item.clock.item
items/coal.png=item.coal
items/comparator.png=item.comparator
items/compass_item.png=item.compass.item
items/cookie.png=item.cookie
items/diamond.png=item.diamond
items/diamond_axe.png=item.diamond.axe
items/diamond_boots.png=item.diamond.boots
items/diamond_chestplate.png=item.diamond.chestplate
items/diamond_helmet.png=item.diamond.helmet
items/diamond_hoe.png=item.diamond.hoe
items/diamond_horse_armor.png=item.diamond.horse.armor
items/diamond_leggings.png=item.diamond.leggings
items/diamond_pickaxe.png=item.diamond.pickaxe
items/diamond_shovel.png=item.diamond.shovel
items/diamond_sword.png=item.diamond.sword
items/door_acacia.png=item.door.acacia
items/door_birch.png=item.door.birch
items/door_dark_oak.png=item.door.dark.oak
items/door_iron.png=item.door.iron
items/door_jungle.png=item.door.jungle
items/door_spruce.png=item.door.spruce
items/door_wood.png=item.door.wood
items/dye_powder_black.png=item.dye.powder.black
items/dye_powder_blue.png=item.dye.powder.blue
items/dye_powder_brown.png=item.dye.powder.brown
items/dye_powder_cyan.png=item.dye.powder.cyan
items/dye_powder_gray.png=item.dye.powder.gray
items/dye_powder_green.png=item.dye.powder.green
items/dye_powder_light_blue.png=item.dye.powder.light.blue
items/dye_powder_lime.png=item.dye.powder.lime
items/dye_powder_magenta.png=item.dye.powder.magenta
items/dye_powder_orange.png=item.dye.powder.orange
items/dye_powder_pink.png=item.dye.powder.pink
items/dye_powder_purple.png=item.dye.powder.purple
items/dye_powder_red.png=item.dye.powder.red
items/dye_powder_silver.png=item.dye.powder.silver
items/dye_powder_white.png=item.dye.powder.white
items/dye_powder_yellow.png=item.dye.powder.yellow
items/egg.png=item.egg
items/egg_bat.png=item.egg.bat
items/egg_blaze.png=item.egg.blaze
items/egg_cave_spider.png=item.egg.cave.spider
items/egg_chicken.png=item.egg.chicken
items/egg_cow.png=item.egg.cow
items/egg_creeper.png=item.egg.creeper
items/egg_donkey.png=item.egg.donkey
items/egg_enderman.png=item.egg.enderman
items/egg_endermite.png=item.egg.endermite
items/egg_ghast.png=item.egg.ghast
items/egg_guardian.png=item.egg.guardian
items/egg_horse.png=item.egg.horse
items/egg_husk.png=item.egg.husk
items/egg_lava_slime.png=item.egg.lava.slime
items/egg_mule.png=item.egg.mule
items/egg_mushroomcow.png=item.egg.mushroomcow
items/egg_null.png=item.egg.null
items/egg_ocelot.png=item.egg.ocelot
items/egg_pig.png=item.egg.pig
items/egg_pigzombie.png=item.egg.pigzombie
items/egg_rabbit.png=item.egg.rabbit
items/egg_sheep.png=item.egg.sheep
items/egg_silverfish.png=item.egg.silverfish
items/egg_skeleton.png=item.egg.skeleton
items/egg_skeletonhorse.png=item.egg.skeletonhorse
items/egg_slime.png=item.egg.slime
items/egg_spider.png=item.egg.spider
items/egg_squid.png=item.egg.squid
items/egg_stray.png=item.egg.stray
items/egg_villager.png=item.egg.villager
items/egg_witch.png=item.egg.witch
items/egg_wither.png=item.egg.wither
items/egg_wolf.png=item.egg.wolf
items/egg_zombie.png=item.egg.zombie
items/egg_zombiehorse.png=item.egg.zombiehorse
items/emerald.png=item.emerald
items/empty_armor_slot_boots.png=item.empty.armor.slot.boots
items/empty_armor_slot_chestplate.png=item.empty.armor.slot.chestplate
items/empty_armor_slot_helmet.png=item.empty.armor.slot.helmet
items/empty_armor_slot_leggings.png=item.empty.armor.slot.leggings
items/ender_eye.png=item.ender.eye
items/experience_bottle.png=item.experience.bottle
items/feather.png=item.feather
items/fireball.png=item.fireball
items/fireworks.png=item.fireworks
items/fireworks_charge.png=item.fireworks.charge
items/fireworks_charge_overlay.png=item.fireworks.charge.overlay
items/fish_clownfish_raw.png=item.fish.clownfish.raw
items/fish_cooked.png=item.fish.cooked
items/fish_pufferfish_raw.png=item.fish.pufferfish.raw
items/fish_raw.png=item.fish.raw
items/fish_salmon_cooked.png=item.fish.salmon.cooked
items/fish_salmon_raw.png=item.fish.salmon.raw
items/fishing_rod_cast.png=item.fishing.rod.cast
items/fishing_rod_uncast.png=item.fishing.rod.uncast
items/flint.png=item.flint
items/flint_and_steel.png=item.flint.and.steel
items/flower_pot.png=item.flower.pot
items/ghast_tear.png=item.ghast.tear
items/glowstone_dust.png=item.glowstone.dust
items/gold_axe.png=item.gold.axe
items/gold_boots.png=item.gold.boots
items/gold_chestplate.png=item.gold.chestplate
items/gold_helmet.png=item.gold.helmet
items/gold_hoe.png=item.gold.hoe
items/gold_horse_armor.png=item.gold.horse.armor
items/gold_ingot.png=item.gold.ingot
items/gold_leggings.png=item.gold.leggings
items/gold_nugget.png=item.gold.nugget
items/gold_pickaxe.png=item.gold.pickaxe
items/gold_shovel.png=item.gold.shovel
items/gold_sword.png=item.gold.sword
items/gunpowder.png=item.gunpowder
items/hopper.png=item.hopper
items/iron_axe.png=item.iron.axe
items/iron_boots.png=item.iron.boots
items/iron_chestplate.png=item.iron.chestplate
items/iron_helmet.png=item.iron.helmet
items/iron_hoe.png=item.iron.hoe
items/iron_horse_armor.png=item.iron.horse.armor
items/iron_ingot.png=item.iron.ingot
items/iron_leggings.png=item.iron.leggings
items/iron_pickaxe.png=item.iron.pickaxe
items/iron_shovel.png=item.iron.shovel
items/iron_sword.png=item.iron.sword
items/item_frame.png=item.item.frame
items/lead.png=item.lead
items/leather.png=item.leather
items/leather_boots.tga=item.leather.boots
items/leather_chestplate.png=item.leather.chestplate
items/leather_helmet.tga=item.leather.helmet
items/leather_horse_armor.tga=item.leather.horse.armor
items/leather_leggings.tga=item.leather.leggings
items/lever.png=item.lever
items/magma_cream.png=item.magma.cream
items/map_empty.png=item.map.empty
items/map_filled.png=item.map.filled
items/melon.png=item.melon
items/melon_speckled.png=item.melon.speckled
items/minecart_chest.png=item.minecart.chest
items/minecart_furnace.png=item.minecart.furnace
items/minecart_hopper.png=item.minecart.hopper
items/minecart_normal.png=item.minecart.normal
items/minecart_tnt.png=item.minecart.tnt
items/mushroom_stew.png=item.mushroom.stew
items/mutton_cooked.png=item.mutton.cooked
items/mutton_raw.png=item.mutton.raw
items/name_tag.png=item.name.tag
items/nether_star.png=item.nether.star
items/nether_wart.png=item.nether.wart
items/netherbrick.png=item.netherbrick
items/painting.png=item.painting
items/paper.png=item.paper
items/porkchop_cooked.png=item.porkchop.cooked
items/porkchop_raw.png=item.porkchop.raw
items/potato.png=item.potato
items/potato_baked.png=item.potato.baked
items/potato_poisonous.png=item.potato.poisonous
items/potion_bottle_absorption.png=item.potion.bottle.absorption
items/potion_bottle_blindness.png=item.potion.bottle.blindness
items/potion_bottle_confusion.png=item.potion.bottle.confusion
items/potion_bottle_damageboost.png=item.potion.bottle.damageBoost
items/potion_bottle_digslowdown.png=item.potion.bottle.digSlowdown
items/potion_bottle_digspeed.png=item.potion.bottle.digSpeed
items/potion_bottle_drinkable.png=item.potion.bottle.drinkable
items/potion_bottle_empty.png=item.potion.bottle.empty
items/potion_bottle_fireresistance.png=item.potion.bottle.fireResistance
items/potion_bottle_harm.png=item.potion.bottle.harm
items/potion_bottle_heal.png=item.potion.bottle.heal
items/potion_bottle_hunger.png=item.potion.bottle.hunger
items/potion_bottle_invisibility.png=item.potion.bottle.invisibility
items/potion_bottle_jump.png=item.potion.bottle.jump
items/potion_bottle_moveslowdown.png=item.potion.bottle.moveSlowdown
items/potion_bottle_movespeed.png=item.potion.bottle.moveSpeed
items/potion_bottle_nightvision.png=item.potion.bottle.nightVision
items/potion_bottle_poison.png=item.potion.bottle.poison
items/potion_bottle_regeneration.png=item.potion.bottle.regeneration
items/potion_bottle_resistance.png=item.potion.bottle.resistance
items/potion_bottle_saturation.png=item.potion.bottle.saturation
items/potion_bottle_splash.png=item.potion.bottle.splash
items/potion_bottle_splash_absorption.png=item.potion.bottle.splash.absorption
items/potion_bottle_splash_blindness.png=item.potion.bottle.splash.blindness
items/potion_bottle_splash_confusion.png=item.potion.bottle.splash.confusion
items/potion_bottle_splash_damageboost.png=item.potion.bottle.splash.damageBoost
items/potion_bottle_splash_digslowdown.png=item.potion.bottle.splash.digSlowdown
items/potion_bottle_splash_digspeed.png=item.potion.bottle.splash.digSpeed
items/potion_bottle_splash_fireresistance.png=item.potion.bottle.splash.fireResistance
items/potion_bottle_splash_harm.png=item.potion.bottle.splash.harm
items/potion_bottle_splash_heal.png=item.potion.bottle.splash.heal
items/potion_bottle_splash_healthboost.png=item.potion.bottle.splash.healthBoost
items/potion_bottle_splash_hunger.png=item.potion.bottle.splash.hunger
items/potion_bottle_splash_invisibility.png=item.potion.bottle.splash.invisibility
items/potion_bottle_splash_jump.png=item.potion.bottle.splash.jump
items/potion_bottle_splash_moveslowdown.png=item.potion.bottle.splash.moveSlowdown
items/potion_bottle_splash_movespeed.png=item.potion.bottle.splash.moveSpeed
items/potion_bottle_splash_nightvision.png=item.potion.bottle.splash.nightVision
items/potion_bottle_splash_poison.png=item.potion.bottle.splash.poison
items/potion_bottle_splash_regeneration.png=item.potion.bottle.splash.regeneration
items/potion_bottle_splash_resistance.png=item.potion.bottle.splash.resistance
items/potion_bottle_splash_saturation.png=item.potion.bottle.splash.saturation
items/potion_bottle_splash_waterbreathing.png=item.potion.bottle.splash.waterBreathing
items/potion_bottle_splash_weakness.png=item.potion.bottle.splash.weakness
items/potion_bottle_splash_wither.png=item.potion.bottle.splash.wither
items/potion_bottle_waterbreathing.png=item.potion.bottle.waterBreathing
items/potion_bottle_weakness.png=item.potion.bottle.weakness
items/potion_bottle_wither.png=item.potion.bottle.wither
items/potion_overlay.png=item.potion.overlay
items/prismarine_crystals.png=item.prismarine.crystals
items/prismarine_shard.png=item.prismarine.shard
items/pumpkin_pie.png=item.pumpkin.pie
items/quartz.png=item.quartz
items/rabbit_cooked.png=item.rabbit.cooked
items/rabbit_foot.png=item.rabbit.foot
items/rabbit_hide.png=item.rabbit.hide
items/rabbit_raw.png=item.rabbit.raw
items/rabbit_stew.png=item.rabbit.stew
items/record_11.png=item.record.11
items/record_13.png=item.record.13
items/record_blocks.png=item.record.blocks
items/record_cat.png=item.record.cat
items/record_chirp.png=item.record.chirp
items/record_far.png=item.record.far
items/record_mall.png=item.record.mall
items/record_mellohi.png=item.record.mellohi
items/record_stal.png=item.record.stal
items/record_strad.png=item.record.strad
items/record_wait.png=item.record.wait
items/record_ward.png=item.record.ward
items/redstone_dust.png=item.redstone.dust
items/reeds.png=item.reeds
items/repeater.png=item.repeater
items/rotten_flesh.png=item.rotten.flesh
items/ruby.png=item.ruby
items/saddle.png=item.saddle
items/seeds_beetroot.png=item.seeds.beetroot
items/seeds_melon.png=item.seeds.melon
items/seeds_pumpkin.png=item.seeds.pumpkin
items/seeds_wheat.png=item.seeds.wheat
items/shears.png=item.shears
items/sign.png=item.sign
items/skull_creeper.png=item.skull.creeper
items/skull_skeleton.png=item.skull.skeleton
items/skull_steve.png=item.skull.steve
items/skull_wither.png=item.skull.wither
items/skull_zombie.png=item.skull.zombie
items/slimeball.png=item.slimeball
items/snowball.png=item.snowball
items/spawn_egg.png=item.spawn.egg
items/spawn_egg_overlay.png=item.spawn.egg.overlay
items/spider_eye.png=item.spider.eye
items/spider_eye_fermented.png=item.spider.eye.fermented
items/stick.png=item.stick
items/stone_axe.png=item.stone.axe
items/stone_hoe.png=item.stone.hoe
items/stone_pickaxe.png=item.stone.pickaxe
items/stone_shovel.png=item.stone.shovel
items/stone_sword.png=item.stone.sword
items/string.png=item.string
items/sugar.png=item.sugar
items/tipped_arrow.png=item.tipped.arrow
items/tipped_arrow_base.png=item.tipped.arrow.base
items/tipped_arrow_fireres.png=item.tipped.arrow.fireres
items/tipped_arrow_harm.png=item.tipped.arrow.harm
items/tipped_arrow_head.png=item.tipped.arrow.head
items/tipped_arrow_healing.png=item.tipped.arrow.healing
items/tipped_arrow_invisibility.png=item.tipped.arrow.invisibility
items/tipped_arrow_leaping.png=item.tipped.arrow.leaping
items/tipped_arrow_luck.png=item.tipped.arrow.luck
items/tipped_arrow_nightvision.png=item.tipped.arrow.nightvision
items/tipped_arrow_poison.png=item.tipped.arrow.poison
items/tipped_arrow_regen.png=item.tipped.arrow.regen
items/tipped_arrow_slow.png=item.tipped.arrow.slow
items/tipped_arrow_strength.png=item.tipped.arrow.strength
items/tipped_arrow_swift.png=item.tipped.arrow.swift
items/tipped_arrow_waterbreathing.png=item.tipped.arrow.waterbreathing
items/tipped_arrow_weakness.png=item.tipped.arrow.weakness
items/wheat.png=item.wheat
items/wood_axe.png=item.wood.axe
items/wood_hoe.png=item.wood.hoe
items/wood_pickaxe.png=item.wood.pickaxe
items/wood_shovel.png=item.wood.shovel
items/wood_sword.png=item.wood.sword
lava_flow.png=atlas.lava.flow
lava_still.png=atlas.lava.still
map/map_background.png=item.map.background
map/map_icons.png=item.map.icons
misc/enchanted_item_glint.png=item.glint
misc/pumpkinblur.png=gui.pumpkinblur
mob/bat.png=mob.bat
mob/blaze.tga=mob.blaze
mob/cat/blackcat.png=mob.cat.black
mob/cat/ocelot.png=mob.cat.ocelot
mob/cat/red.png=mob.cat.red
mob/cat/siamese.png=mob.cat.siamese
mob/cave_spider.tga=mob.spider.cave
mob/chicken.png=mob.chicken
mob/cow.png=mob.cow
mob/creeper.png=mob.creeper
mob/creeper_armor.png=mob.creeper.armor
mob/dummy.png=mob.dummy
mob/enderman.tga=mob.enderman
mob/ghast.png=mob.ghast
mob/ghast_shooting.tga=mob.ghast.shooting
mob/horse/armor/horse_armor_diamond.png=mob.horse.armor.diamond
mob/horse/armor/horse_armor_gold.png=mob.horse.armor.gold
mob/horse/armor/horse_armor_iron.png=mob.horse.armor.iron
mob/horse/armor/horse_armor_leather.tga=mob.horse.armor.leather
mob/horse/armor/horse_armor_none.png=mob.horse.armor.none
mob/horse/donkey.png=mob.horse.donkey
mob/horse/horse_black.png=mob.horse.black
mob/horse/horse_brown.png=mob.horse.brown
mob/horse/horse_chestnut.png=mob.horse.chestnut
mob/horse/horse_creamy.png=mob.horse.creamy
mob/horse/horse_darkbrown.png=mob.horse.darkbrown
mob/horse/horse_gray.png=mob.horse.gray
mob/horse/horse_markings_blackdots.png=mob.horse.markings.blackdots
mob/horse/horse_markings_none.png=mob.horse.markings.none
mob/horse/horse_markings_white.png=mob.horse.markings.white
mob/horse/horse_markings_whitedots.png=mob.horse.markings.whitedots
mob/horse/horse_markings_whitefield.png=mob.horse.markings.whitefield
mob/horse/horse_skeleton.png=mob.horse.skeleton
mob/horse/horse_white.png=mob.horse.white
mob/horse/horse_zombie.png=mob.horse.zombie
mob/horse/mule.png=mob.horse.mule
mob/husk.png=mob.husk
mob/iron_golem.png=mob.iron_golem
mob/magmacube.tga=mob.slime.lava
mob/mooshroom.png=mob.cow.mooshroom
mob/pig.png=mob.pig
mob/pig_saddle.png=mob.pig.saddled
mob/pigzombie.png=mob.zombie.pig
mob/rabbit/blackrabbit.png=mob.rabbit.black
mob/rabbit/brown.png=mob.rabbit.brown
mob/rabbit/gold.png=mob.rabbit.gold
mob/rabbit/salt.png=mob.rabbit.salt
mob/rabbit/toast.png=mob.rabbit.toast
mob/rabbit/white.png=mob.rabbit.white
mob/rabbit/white_splotched.png=mob.rabbit.white_splotched
mob/saddle.png=mob.saddle
mob/sheep.tga=mob.sheep
mob/silverfish.png=mob.silverfish
mob/skeleton.png=mob.skeleton
mob/slime.png=mob.slime
mob/snow_golem.png=mob.snow_golem
mob/spider.tga=mob.spider
mob/squid.png=mob.squid
mob/stray.png=mob.stray
mob/stray_overlay.png=mob.stray.overlay
mob/villager/butcher.png=mob.villager.butcher
mob/villager/farmer.png=mob.villager.farmer
mob/villager/librarian.png=mob.villager.librarian
mob/villager/priest.png=mob.villager.priest
mob/villager/smith.png=mob.villager.smith
mob/witch.png=mob.witch
mob/wither_skeleton.png=mob.skeleton.wither
mob/wolf.png=mob.wolf
mob/wolf_angry.png=mob.wolf.angry
mob/wolf_tame.tga=mob.wolf.tame
mob/zombie.png=mob.zombie
mob/zombie_villager/zombie_butcher.png=mob.zombie.villager.butcher
mob/zombie_villager/zombie_farmer.png=mob.zombie.villager.farmer
mob/zombie_villager/zombie_librarian.png=mob.zombie.villager.librarian
mob/zombie_villager/zombie_priest.png=mob.zombie.villager.priest
mob/zombie_villager/zombie_smith.png=mob.zombie.villager.smith
models/mobs.json=mob.models
particles.png=atlas.particles
portal.png=atlas.portal
terrain_texture.json=atlas.terrain.meta
watch-atlas.png=atlas.watch
water_flow.png=atlas.water.flow
water_still.png=atlas.water.still`;
  const ROOT_ALIASES = new Map([["water_still","water_still.png"],["water_flow","water_flow.png"],["lava_still","lava_still.png"],["lava_flow","lava_flow.png"]]);
  const BLOCK_ALIASES = new Map([["nether_quartz_ore","quartz_ore"],["grass_block_top","grass_top"],["grass_block_side","grass_side"],["grass_block_snow","grass_side_snowed"],["dirt_path_side","grass_path_side"],["dirt_path_top","grass_path_top"],["stone_bricks","stonebrick"],["mossy_stone_bricks","stonebrick_mossy"],["cracked_stone_bricks","stonebrick_cracked"],["chiseled_stone_bricks","stonebrick_carved"],["mossy_cobblestone","cobblestone_mossy"],["smooth_stone","stone_slab_top"],["smooth_stone_slab_side","stone_slab_side"],["nether_bricks","nether_brick"],["terracotta","hardened_clay"],["spawner","mob_spawner"],["note_block","noteblock"],["slime_block","slime"],["snow_block","snow"],["packed_ice","ice_packed"],["dead_bush","deadbush"],["lily_pad","waterlily"],["cobweb","web"],["sugar_cane","reeds"],["torch","torch_on"],["redstone_lamp","redstone_lamp_off"],["repeater","repeater_off"],["comparator","comparator_off"],["tripwire","trip_wire"],["tripwire_hook","trip_wire_source"],["farmland","farmland_dry"],["farmland_moist","farmland_wet"],["piston_top","piston_top_normal"],["carved_pumpkin","pumpkin_face_off"],["jack_o_lantern","pumpkin_face_on"],["anvil","anvil_base"],["anvil_top","anvil_top_damaged_0"],["chipped_anvil_top","anvil_top_damaged_1"],["damaged_anvil_top","anvil_top_damaged_2"],["chipped_anvil_top_damaged","anvil_top_damaged_1"],["damaged_anvil_top_damaged","anvil_top_damaged_2"],["end_portal_frame_eye","endframe_eye"],["end_portal_frame_side","endframe_side"],["end_portal_frame_top","endframe_top"],["stonecutter_saw","stonecutter_other_side"],["bricks","brick"],["podzol_top","dirt_podzol_top"],["podzol_side","dirt_podzol_side"],["podzol","dirt_podzol_top"],["mushroom_stem","mushroom_block_skin_stem"],["brown_mushroom_block","mushroom_block_skin_brown"],["red_mushroom_block","mushroom_block_skin_red"],["brown_mushroom","mushroom_brown"],["red_mushroom","mushroom_red"],["dandelion","flower_dandelion"],["poppy","flower_rose"],["blue_orchid","flower_blue_orchid"],["allium","flower_allium"],["azure_bluet","flower_houstonia"],["oxeye_daisy","flower_oxeye_daisy"],["red_tulip","flower_tulip_red"],["orange_tulip","flower_tulip_orange"],["white_tulip","flower_tulip_white"],["pink_tulip","flower_tulip_pink"],["tall_grass","tallgrass"],["large_fern_bottom","double_plant_fern_bottom"],["large_fern_top","double_plant_fern_top"],["tall_grass_bottom","double_plant_grass_bottom"],["tall_grass_top","double_plant_grass_top"],["sunflower_bottom","double_plant_sunflower_bottom"],["sunflower_top","double_plant_sunflower_top"],["sunflower_front","double_plant_sunflower_front"],["sunflower_back","double_plant_sunflower_back"],["rose_bush_bottom","double_plant_rose_bottom"],["rose_bush_top","double_plant_rose_top"],["lilac_bottom","double_plant_syringa_bottom"],["lilac_top","double_plant_syringa_top"],["peony_bottom","double_plant_paeonia_bottom"],["peony_top","double_plant_paeonia_top"],["granite","stone_granite"],["polished_granite","stone_granite_smooth"],["diorite","stone_diorite"],["polished_diorite","stone_diorite_smooth"],["andesite","stone_andesite"],["polished_andesite","stone_andesite_smooth"],["cut_sandstone","sandstone_smooth"],["chiseled_sandstone","sandstone_carved"],["sandstone","sandstone_normal"],["cut_red_sandstone","red_sandstone_smooth"],["chiseled_red_sandstone","red_sandstone_carved"],["red_sandstone","red_sandstone_normal"],["rail","rail_normal"],["rail_corner","rail_normal_turned"],["powered_rail","rail_golden"],["powered_rail_on","rail_golden_powered"],["detector_rail","rail_detector"],["detector_rail_on","rail_detector_powered"],["activator_rail","rail_activator"],["activator_rail_on","rail_activator_powered"],["sponge_wet","sponge"],["redstone_torch","redstone_torch_on"],["unlit_redstone_torch","redstone_torch_off"],["oak_trapdoor","trapdoor"],["oak_log","log_oak"],["oak_wood","log_oak"],["oak_planks","planks_oak"],["oak_leaves","leaves_oak"],["oak_log_top","log_oak_top"],["oak_sapling","sapling_oak"],["oak_door_lower","door_wood_lower"],["oak_door_upper","door_wood_upper"],["spruce_log","log_spruce"],["spruce_wood","log_spruce"],["spruce_planks","planks_spruce"],["spruce_leaves","leaves_spruce"],["spruce_log_top","log_spruce_top"],["spruce_sapling","sapling_spruce"],["spruce_door_lower","door_spruce_lower"],["spruce_door_upper","door_spruce_upper"],["birch_log","log_birch"],["birch_wood","log_birch"],["birch_planks","planks_birch"],["birch_leaves","leaves_birch"],["birch_log_top","log_birch_top"],["birch_sapling","sapling_birch"],["birch_door_lower","door_birch_lower"],["birch_door_upper","door_birch_upper"],["jungle_log","log_jungle"],["jungle_wood","log_jungle"],["jungle_planks","planks_jungle"],["jungle_leaves","leaves_jungle"],["jungle_log_top","log_jungle_top"],["jungle_sapling","sapling_jungle"],["jungle_door_lower","door_jungle_lower"],["jungle_door_upper","door_jungle_upper"],["acacia_log","log_acacia"],["acacia_wood","log_acacia"],["acacia_planks","planks_acacia"],["acacia_leaves","leaves_acacia"],["acacia_log_top","log_acacia_top"],["acacia_sapling","sapling_acacia"],["acacia_door_lower","door_acacia_lower"],["acacia_door_upper","door_acacia_upper"],["dark_oak_log","log_big_oak"],["dark_oak_wood","log_big_oak"],["dark_oak_planks","planks_big_oak"],["dark_oak_leaves","leaves_big_oak"],["dark_oak_log_top","log_big_oak_top"],["dark_oak_sapling","sapling_roofed_oak"],["dark_oak_door_lower","door_dark_oak_lower"],["dark_oak_door_upper","door_dark_oak_upper"],["white_wool","wool_colored_white"],["white_terracotta","hardened_clay_stained_white"],["orange_wool","wool_colored_orange"],["orange_terracotta","hardened_clay_stained_orange"],["magenta_wool","wool_colored_magenta"],["magenta_terracotta","hardened_clay_stained_magenta"],["light_blue_wool","wool_colored_light_blue"],["light_blue_terracotta","hardened_clay_stained_light_blue"],["yellow_wool","wool_colored_yellow"],["yellow_terracotta","hardened_clay_stained_yellow"],["lime_wool","wool_colored_lime"],["lime_terracotta","hardened_clay_stained_lime"],["pink_wool","wool_colored_pink"],["pink_terracotta","hardened_clay_stained_pink"],["gray_wool","wool_colored_gray"],["gray_terracotta","hardened_clay_stained_gray"],["light_gray_wool","wool_colored_silver"],["light_gray_terracotta","hardened_clay_stained_silver"],["cyan_wool","wool_colored_cyan"],["cyan_terracotta","hardened_clay_stained_cyan"],["purple_wool","wool_colored_purple"],["purple_terracotta","hardened_clay_stained_purple"],["blue_wool","wool_colored_blue"],["blue_terracotta","hardened_clay_stained_blue"],["brown_wool","wool_colored_brown"],["brown_terracotta","hardened_clay_stained_brown"],["green_wool","wool_colored_green"],["green_terracotta","hardened_clay_stained_green"],["red_wool","wool_colored_red"],["red_terracotta","hardened_clay_stained_red"],["black_wool","wool_colored_black"],["black_terracotta","hardened_clay_stained_black"],["wheat_stage0","wheat_stage_0"],["wheat_stage1","wheat_stage_1"],["wheat_stage2","wheat_stage_2"],["wheat_stage3","wheat_stage_3"],["wheat_stage4","wheat_stage_4"],["wheat_stage5","wheat_stage_5"],["wheat_stage6","wheat_stage_6"],["wheat_stage7","wheat_stage_7"],["carrots_stage0","carrots_stage_0"],["potatoes_stage0","potatoes_stage_0"],["beetroots_stage0","beetroot_stage_0"],["carrots_stage1","carrots_stage_1"],["potatoes_stage1","potatoes_stage_1"],["beetroots_stage1","beetroot_stage_1"],["carrots_stage2","carrots_stage_2"],["potatoes_stage2","potatoes_stage_2"],["beetroots_stage2","beetroot_stage_2"],["carrots_stage3","carrots_stage_3"],["potatoes_stage3","potatoes_stage_3"],["beetroots_stage3","beetroot_stage_3"],["cocoa_stage0","cocoa_stage_0"],["nether_wart_stage0","nether_wart_stage_0"],["cocoa_stage1","cocoa_stage_1"],["nether_wart_stage1","nether_wart_stage_1"],["cocoa_stage2","cocoa_stage_2"],["nether_wart_stage2","nether_wart_stage_2"]]);
  const ITEM_ALIASES = new Map([["clock","clock_item"],["compass","compass_item"],["bow","bow_standby"],["fish_cod_raw","fish_raw"],["fish_cod_cooked","fish_cooked"],["cod","fish_raw"],["cooked_cod","fish_cooked"],["salmon","fish_salmon_raw"],["cooked_salmon","fish_salmon_cooked"],["tropical_fish","fish_clownfish_raw"],["pufferfish","fish_pufferfish_raw"],["sugar_cane","reeds"],["redstone","redstone_dust"],["slime_ball","slimeball"],["fermented_spider_eye","spider_eye_fermented"],["glistering_melon_slice","melon_speckled"],["firework_star","fireworks_charge"],["firework_star_overlay","fireworks_charge_overlay"],["firework_rocket","fireworks"],["book","book_normal"],["writable_book","book_writable"],["written_book","book_written"],["enchanted_book","book_enchanted"],["map","map_empty"],["filled_map","map_filled"],["bucket","bucket_empty"],["water_bucket","bucket_water"],["lava_bucket","bucket_lava"],["milk_bucket","bucket_milk"],["fishing_rod","fishing_rod_uncast"],["fire_charge","fireball"],["glass_bottle","potion_bottle_empty"],["beef","beef_raw"],["cooked_beef","beef_cooked"],["chicken","chicken_raw"],["cooked_chicken","chicken_cooked"],["porkchop","porkchop_raw"],["cooked_porkchop","porkchop_cooked"],["mutton","mutton_raw"],["cooked_mutton","mutton_cooked"],["rabbit","rabbit_raw"],["cooked_rabbit","rabbit_cooked"],["fish","fish_raw"],["cooked_fish","fish_cooked"],["horse_armor_iron","iron_horse_armor"],["horse_armor_gold","gold_horse_armor"],["horse_armor_diamond","diamond_horse_armor"],["horse_armor_leather","leather_horse_armor"],["nether_brick","netherbrick"],["nether_quartz","quartz"],["oak_door","door_wood"],["oak_sign","sign"],["wooden_sword","wood_sword"],["wooden_pickaxe","wood_pickaxe"],["wooden_axe","wood_axe"],["wooden_shovel","wood_shovel"],["wooden_hoe","wood_hoe"],["wooden_helmet","wood_helmet"],["wooden_chestplate","wood_chestplate"],["wooden_leggings","wood_leggings"],["wooden_boots","wood_boots"],["golden_sword","gold_sword"],["golden_pickaxe","gold_pickaxe"],["golden_axe","gold_axe"],["golden_shovel","gold_shovel"],["golden_hoe","gold_hoe"],["golden_helmet","gold_helmet"],["golden_chestplate","gold_chestplate"],["golden_leggings","gold_leggings"],["golden_boots","gold_boots"],["golden_apple","apple_golden"],["golden_carrot","carrot_golden"],["golden_horse_armor","gold_horse_armor"],["golden_ingot","gold_ingot"],["golden_nugget","gold_nugget"],["white_dye","dye_powder_white"],["orange_dye","dye_powder_orange"],["magenta_dye","dye_powder_magenta"],["light_blue_dye","dye_powder_light_blue"],["yellow_dye","dye_powder_yellow"],["lime_dye","dye_powder_lime"],["pink_dye","dye_powder_pink"],["gray_dye","dye_powder_gray"],["light_gray_dye","dye_powder_silver"],["cyan_dye","dye_powder_cyan"],["purple_dye","dye_powder_purple"],["blue_dye","dye_powder_blue"],["brown_dye","dye_powder_brown"],["green_dye","dye_powder_green"],["red_dye","dye_powder_red"],["black_dye","dye_powder_black"]]);
  const VILLAGER_PROFESSIONS = new Map([["butcher","butcher"],["farmer","farmer"],["librarian","librarian"],["priest","priest"],["cleric","priest"],["smith","smith"],["weaponsmith","smith"],["toolsmith","smith"],["armorer","smith"],["shepherd","farmer"],["fletcher","smith"],["fisherman","farmer"],["leatherworker","smith"],["mason","smith"],["nitwit","farmer"]]);

  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function u16(b, o) { return b[o] | (b[o + 1] << 8); }
  function u32(b, o) {
    return (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
  }
  function readU32BE(b, o) {
    return ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;
  }

  async function transformBytes(bytes, Ctor, format) {
    const input = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    const stream = new Blob([input]).stream().pipeThrough(new Ctor(format));
    const reader = stream.getReader();
    const chunks = [];
    let total = 0;
    for (;;) {
      const r = await reader.read();
      if (r.done) break;
      chunks.push(r.value);
      total += r.value.length;
    }
    const out = new Uint8Array(total);
    let off = 0;
    for (const c of chunks) { out.set(c, off); off += c.length; }
    return out;
  }

  function inflateRaw(bytes) { return transformBytes(bytes, DecompressionStream, 'deflate-raw'); }
  function inflateZlib(bytes) { return transformBytes(bytes, DecompressionStream, 'deflate'); }
  function deflateZlib(bytes) { return transformBytes(bytes, CompressionStream, 'deflate'); }

  function makeZip(files) {
    const enc = new TextEncoder();
    const localChunks = [];
    const centralChunks = [];
    let offset = 0;

    for (const f of files) {
      const nameBytes = enc.encode(f.name);
      const data = f.data instanceof Uint8Array ? f.data : new Uint8Array(f.data);
      const crc = crc32(data);

      const local = new Uint8Array(30 + nameBytes.length);
      const dv = new DataView(local.buffer);
      dv.setUint32(0, 0x04034b50, true);
      dv.setUint16(4, 20, true);
      dv.setUint16(6, 0x0800, true);
      dv.setUint16(8, 0, true);
      dv.setUint16(10, 0, true);
      dv.setUint16(12, 0, true);
      dv.setUint32(14, crc, true);
      dv.setUint32(18, data.length, true);
      dv.setUint32(22, data.length, true);
      dv.setUint16(26, nameBytes.length, true);
      dv.setUint16(28, 0, true);
      local.set(nameBytes, 30);

      localChunks.push(local, data);

      const cen = new Uint8Array(46 + nameBytes.length);
      const cdv = new DataView(cen.buffer);
      cdv.setUint32(0, 0x02014b50, true);
      cdv.setUint16(4, 20, true);
      cdv.setUint16(6, 20, true);
      cdv.setUint16(8, 0x0800, true);
      cdv.setUint16(10, 0, true);
      cdv.setUint16(12, 0, true);
      cdv.setUint16(14, 0, true);
      cdv.setUint32(16, crc, true);
      cdv.setUint32(20, data.length, true);
      cdv.setUint32(24, data.length, true);
      cdv.setUint16(28, nameBytes.length, true);
      cdv.setUint32(42, offset, true);
      cen.set(nameBytes, 46);
      centralChunks.push(cen);

      offset += local.length + data.length;
    }

    let centralSize = 0;
    for (const c of centralChunks) centralSize += c.length;

    const eocd = new Uint8Array(22);
    const edv = new DataView(eocd.buffer);
    edv.setUint32(0, 0x06054b50, true);
    edv.setUint16(8, centralChunks.length, true);
    edv.setUint16(10, centralChunks.length, true);
    edv.setUint32(12, centralSize, true);
    edv.setUint32(16, offset, true);

    const all = localChunks.concat(centralChunks, [eocd]);
    let total = 0;
    for (const a of all) total += a.length;
    const out = new Uint8Array(total);
    let p = 0;
    for (const a of all) { out.set(a, p); p += a.length; }
    return out;
  }

  async function readZip(input, keep) {
    const b = input instanceof Uint8Array ? input : new Uint8Array(input);
    if (b.length < 22) throw new Error('Not a zip archive');
    let eocd = -1;
    const min = Math.max(0, b.length - 65557);
    for (let i = b.length - 22; i >= min; i--) {
      if (u32(b, i) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('Not a zip archive');
    const totalEntries = u16(b, eocd + 10);
    const cdSize = u32(b, eocd + 12);
    const cdOffset = u32(b, eocd + 16);
    if (cdOffset + cdSize > b.length) throw new Error('Corrupt zip central directory');
    const out = [];
    let pos = cdOffset;
    for (let n = 0; n < totalEntries; n++) {
      if (pos + 46 > b.length || u32(b, pos) !== 0x02014b50) throw new Error('Corrupt zip entry');
      const flags = u16(b, pos + 8);
      const method = u16(b, pos + 10);
      const compSize = u32(b, pos + 20);
      const uncompSize = u32(b, pos + 24);
      const nameLen = u16(b, pos + 28);
      const extraLen = u16(b, pos + 30);
      const commentLen = u16(b, pos + 32);
      const localOffset = u32(b, pos + 42);
      if (pos + 46 + nameLen + extraLen + commentLen > b.length) throw new Error('Corrupt zip entry header');
      const nameBytes = b.subarray(pos + 46, pos + 46 + nameLen);
      const name = new TextDecoder('utf-8').decode(nameBytes).replace(/\\/g, '/').replace(/^\.\//, '');
      pos += 46 + nameLen + extraLen + commentLen;
      if (name.endsWith('/')) continue;
      if (keep && !keep(name)) continue;
      if (flags & 1) continue;
      if (method !== 0 && method !== 8) continue;
      if (uncompSize > 64 * 1024 * 1024) continue;
      if (localOffset + 30 > b.length || u32(b, localOffset) !== 0x04034b50) {
        throw new Error('Corrupt local file header');
      }
      const dataOffset = localOffset + 30 + u16(b, localOffset + 26) + u16(b, localOffset + 28);
      if (dataOffset + compSize > b.length) throw new Error('Corrupt zip entry data');
      const comp = b.subarray(dataOffset, dataOffset + compSize);
      let data;
      if (method === 0) {
        if (compSize !== uncompSize) throw new Error('Bad stored zip entry size');
        data = comp.slice();
      } else {
        data = await inflateRaw(comp);
      }
      out.push({ name, data });
    }
    return out;
  }

  function pngChunk(type, data) {
    const out = new Uint8Array(12 + data.length);
    const dv = new DataView(out.buffer);
    dv.setUint32(0, data.length, false);
    for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
    out.set(data, 8);
    dv.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)), false);
    return out;
  }

  async function encodePngRgba(width, height, rgba) {
    if (!width || !height || rgba.length < width * height * 4) {
      throw new Error('Invalid RGBA image data');
    }
    const stride = width * 4;
    const raw = new Uint8Array(height * (stride + 1));
    for (let y = 0; y < height; y++) {
      raw[y * (stride + 1)] = 0;
      raw.set(rgba.subarray(y * stride, y * stride + stride), y * (stride + 1) + 1);
    }
    const idat = await deflateZlib(raw);
    const ihdr = new Uint8Array(13);
    const dv = new DataView(ihdr.buffer);
    dv.setUint32(0, width, false);
    dv.setUint32(4, height, false);
    ihdr[8] = 8;
    ihdr[9] = 6;
    ihdr[10] = 0;
    ihdr[11] = 0;
    ihdr[12] = 0;
    const sig = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const parts = [sig, pngChunk('IHDR', ihdr), pngChunk('IDAT', idat), pngChunk('IEND', new Uint8Array(0))];
    let total = 0;
    for (const p of parts) total += p.length;
    const out = new Uint8Array(total);
    let off = 0;
    for (const p of parts) { out.set(p, off); off += p.length; }
    return out;
  }

  function packedSample(line, lineOff, index, depth) {
    const bitPos = index * depth;
    const byte = line[lineOff + (bitPos >> 3)];
    const shift = 8 - depth - (bitPos & 7);
    return (byte >> shift) & ((1 << depth) - 1);
  }

  function paeth(a, b, c) {
    const p = a + b - c;
    const pa = Math.abs(p - a);
    const pb = Math.abs(p - b);
    const pc = Math.abs(p - c);
    if (pa <= pb && pa <= pc) return a;
    return pb <= pc ? b : c;
  }

  async function decodePng(input) {
    const b = input instanceof Uint8Array ? input : new Uint8Array(input);
    const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
    if (b.length < 33) throw new Error('Not a PNG');
    for (let i = 0; i < 8; i++) if (b[i] !== sig[i]) throw new Error('Not a PNG');
    let pos = 8;
    let width = 0, height = 0, bitDepth = 0, colorType = 0, interlace = 0;
    let palette = null, transparency = null;
    const idatParts = [];
    let idatLen = 0;
    while (pos + 8 <= b.length) {
      const len = readU32BE(b, pos);
      const type = String.fromCharCode(b[pos + 4], b[pos + 5], b[pos + 6], b[pos + 7]);
      const dataStart = pos + 8;
      if (dataStart + len + 4 > b.length) throw new Error('Truncated PNG chunk');
      const data = b.subarray(dataStart, dataStart + len);
      pos = dataStart + len + 4;
      if (type === 'IHDR') {
        if (len < 13) throw new Error('Bad PNG IHDR');
        width = readU32BE(data, 0);
        height = readU32BE(data, 4);
        bitDepth = data[8];
        colorType = data[9];
        if (data[10] !== 0 || data[11] !== 0) throw new Error('Unsupported PNG compression/filter');
        interlace = data[12];
      } else if (type === 'PLTE') {
        palette = data.slice();
      } else if (type === 'tRNS') {
        transparency = data.slice();
      } else if (type === 'IDAT') {
        idatParts.push(data);
        idatLen += data.length;
      } else if (type === 'IEND') {
        break;
      }
    }
    if (!width || !height) throw new Error('PNG missing IHDR');
    if (interlace !== 0) throw new Error('Interlaced PNG is not supported');
    const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[colorType];
    if (!channels) throw new Error('Unsupported PNG color type');
    if (bitDepth !== 1 && bitDepth !== 2 && bitDepth !== 4 && bitDepth !== 8 && bitDepth !== 16) {
      throw new Error('Unsupported PNG bit depth');
    }
    if (!idatLen) throw new Error('PNG missing image data');
    const idat = new Uint8Array(idatLen);
    let ioff = 0;
    for (const part of idatParts) { idat.set(part, ioff); ioff += part.length; }
    const inflated = await inflateZlib(idat);
    const bitsPerPixel = channels * bitDepth;
    const stride = Math.ceil(width * bitsPerPixel / 8);
    const bpp = Math.max(1, Math.ceil(bitsPerPixel / 8));
    if (inflated.length < height * (stride + 1)) throw new Error('PNG pixel data too short');
    const lines = new Uint8Array(height * stride);
    for (let y = 0; y < height; y++) {
      const srcOff = y * (stride + 1);
      const ft = inflated[srcOff];
      const lineOff = y * stride;
      for (let x = 0; x < stride; x++) {
        const v = inflated[srcOff + 1 + x];
        const a = x >= bpp ? lines[lineOff + x - bpp] : 0;
        const bb = y > 0 ? lines[lineOff - stride + x] : 0;
        const c = (y > 0 && x >= bpp) ? lines[lineOff - stride + x - bpp] : 0;
        let val;
        switch (ft) {
          case 0: val = v; break;
          case 1: val = v + a; break;
          case 2: val = v + bb; break;
          case 3: val = v + ((a + bb) >> 1); break;
          case 4: val = v + paeth(a, bb, c); break;
          default: throw new Error('Bad PNG filter');
        }
        lines[lineOff + x] = val & 255;
      }
    }
    const out = new Uint8Array(width * height * 4);
    const trnsGray = (colorType === 0 && transparency && transparency.length >= 2)
      ? ((transparency[0] << 8) | transparency[1]) : -1;
    const trnsRgb = (colorType === 2 && transparency && transparency.length >= 6)
      ? [
        (transparency[0] << 8) | transparency[1],
        (transparency[2] << 8) | transparency[3],
        (transparency[4] << 8) | transparency[5]
      ] : null;
    let o = 0;
    for (let y = 0; y < height; y++) {
      const lo = y * stride;
      if (colorType === 0) {
        if (bitDepth < 8) {
          const max = (1 << bitDepth) - 1;
          for (let x = 0; x < width; x++) {
            const v = packedSample(lines, lo, x, bitDepth);
            const g = Math.round(v * 255 / max);
            out[o++] = g; out[o++] = g; out[o++] = g; out[o++] = 255;
          }
        } else if (bitDepth === 8) {
          for (let x = 0; x < width; x++) {
            const v = lines[lo + x];
            out[o++] = v; out[o++] = v; out[o++] = v;
            out[o++] = trnsGray === v ? 0 : 255;
          }
        } else {
          for (let x = 0; x < width; x++) {
            const hi = lines[lo + x * 2];
            const v16 = (hi << 8) | lines[lo + x * 2 + 1];
            out[o++] = hi; out[o++] = hi; out[o++] = hi;
            out[o++] = trnsGray === v16 ? 0 : 255;
          }
        }
      } else if (colorType === 2) {
        if (bitDepth === 8) {
          for (let x = 0; x < width; x++) {
            const p = lo + x * 3;
            const r = lines[p], g = lines[p + 1], bch = lines[p + 2];
            out[o++] = r; out[o++] = g; out[o++] = bch;
            out[o++] = (trnsRgb && trnsRgb[0] === r && trnsRgb[1] === g && trnsRgb[2] === bch) ? 0 : 255;
          }
        } else {
          for (let x = 0; x < width; x++) {
            const p = lo + x * 6;
            const r = lines[p], g = lines[p + 2], bch = lines[p + 4];
            out[o++] = r; out[o++] = g; out[o++] = bch;
            let alpha = 255;
            if (trnsRgb) {
              const r16 = (lines[p] << 8) | lines[p + 1];
              const g16 = (lines[p + 2] << 8) | lines[p + 3];
              const b16 = (lines[p + 4] << 8) | lines[p + 5];
              if (trnsRgb[0] === r16 && trnsRgb[1] === g16 && trnsRgb[2] === b16) alpha = 0;
            }
            out[o++] = alpha;
          }
        }
      } else if (colorType === 3) {
        if (!palette) throw new Error('PNG missing palette');
        for (let x = 0; x < width; x++) {
          const idx = bitDepth === 8 ? lines[lo + x] : packedSample(lines, lo, x, bitDepth);
          const p = idx * 3;
          if (p + 2 >= palette.length) throw new Error('PNG palette index out of range');
          out[o++] = palette[p];
          out[o++] = palette[p + 1];
          out[o++] = palette[p + 2];
          out[o++] = (transparency && idx < transparency.length) ? transparency[idx] : 255;
        }
      } else if (colorType === 4) {
        if (bitDepth === 8) {
          for (let x = 0; x < width; x++) {
            const p = lo + x * 2;
            const g = lines[p];
            out[o++] = g; out[o++] = g; out[o++] = g; out[o++] = lines[p + 1];
          }
        } else {
          for (let x = 0; x < width; x++) {
            const p = lo + x * 4;
            const g = lines[p];
            out[o++] = g; out[o++] = g; out[o++] = g; out[o++] = lines[p + 2];
          }
        }
      } else if (colorType === 6) {
        if (bitDepth === 8) {
          for (let x = 0; x < width; x++) {
            const p = lo + x * 4;
            out[o++] = lines[p];
            out[o++] = lines[p + 1];
            out[o++] = lines[p + 2];
            out[o++] = lines[p + 3];
          }
        } else {
          for (let x = 0; x < width; x++) {
            const p = lo + x * 8;
            out[o++] = lines[p];
            out[o++] = lines[p + 2];
            out[o++] = lines[p + 4];
            out[o++] = lines[p + 6];
          }
        }
      }
    }
    return { width, height, data: out, colorType, bitDepth };
  }

  function decodeTga(input) {
    const d = input instanceof Uint8Array ? input : new Uint8Array(input);
    if (d.length < 18) throw new Error('Not a TGA image');
    const idLength = d[0];
    const colorMapType = d[1];
    const imageType = d[2];
    const width = u16(d, 12);
    const height = u16(d, 14);
    const bpp = d[16];
    const desc = d[17];
    if (width <= 0 || height <= 0 || width * height > 16 * 1024 * 1024) {
      throw new Error('Invalid TGA dimensions');
    }
    if (colorMapType !== 0) throw new Error('Color-mapped TGA is not supported');
    const isRle = imageType === 10 || imageType === 11;
    const isGray = imageType === 3 || imageType === 11;
    if (!(imageType === 2 || imageType === 3 || imageType === 10 || imageType === 11)) {
      throw new Error('Unsupported TGA image type');
    }
    const bytes = bpp >> 3;
    if (isGray) {
      if (bytes !== 1) throw new Error('Unsupported grayscale TGA depth');
    } else if (bytes !== 3 && bytes !== 4) {
      throw new Error('Unsupported TGA color depth');
    }
    let pos = 18 + idLength;
    const total = width * height;
    const out = new Uint8Array(total * 4);
    const topOrigin = (desc & 0x20) !== 0;
    const rightOrigin = (desc & 0x10) !== 0;
    let written = 0;
    let pr = 0, pg = 0, pb = 0, pa = 255;
    function readPixel() {
      if (bytes === 1) {
        if (pos + 1 > d.length) return false;
        const v = d[pos++];
        pr = v; pg = v; pb = v; pa = 255;
        return true;
      }
      if (pos + bytes > d.length) return false;
      pb = d[pos];
      pg = d[pos + 1];
      pr = d[pos + 2];
      pa = bytes === 4 ? d[pos + 3] : 255;
      pos += bytes;
      return true;
    }
    function storePixel() {
      if (written >= total) return;
      const row = Math.floor(written / width);
      const col = written % width;
      const dy = topOrigin ? row : height - 1 - row;
      const dx = rightOrigin ? width - 1 - col : col;
      const o = (dy * width + dx) * 4;
      out[o] = pr; out[o + 1] = pg; out[o + 2] = pb; out[o + 3] = pa;
      written++;
    }
    if (!isRle) {
      if (pos + total * bytes > d.length) throw new Error('Truncated TGA image data');
      while (written < total) {
        if (!readPixel()) throw new Error('Truncated TGA image data');
        storePixel();
      }
    } else {
      while (written < total) {
        if (pos >= d.length) throw new Error('Truncated TGA RLE data');
        const header = d[pos++];
        const count = (header & 0x7f) + 1;
        if (header & 0x80) {
          if (!readPixel()) throw new Error('Truncated TGA RLE pixel');
          for (let k = 0; k < count && written < total; k++) storePixel();
        } else {
          for (let k = 0; k < count && written < total; k++) {
            if (!readPixel()) throw new Error('Truncated TGA RLE pixel');
            storePixel();
          }
        }
      }
    }
    return { width, height, data: out };
  }

  function detectImageFormat(input) {
    const b = input instanceof Uint8Array ? input : new Uint8Array(input);
    if (b.length >= 8 &&
        b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 &&
        b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) {
      return 'png';
    }
    if (b.length >= 18 && b[1] === 0) {
      const t = b[2];
      if (t === 2 || t === 3 || t === 10 || t === 11) return 'tga';
    }
    return null;
  }

  function buildAxisSpans(srcSize, dstSize) {
    const out = new Array(dstSize);
    const scale = srcSize / dstSize;
    for (let d = 0; d < dstSize; d++) {
      const start = d * scale;
      const end = (d + 1) * scale;
      const first = Math.floor(start);
      const last = Math.min(srcSize - 1, Math.ceil(end) - 1);
      const idx = [];
      const weight = [];
      for (let s = first; s <= last; s++) {
        const lo = Math.max(start, s);
        const hi = Math.min(end, s + 1);
        let cov = (hi - lo) / scale;
        if (cov < 0) cov = 0;
        if (cov > 1) cov = 1;
        idx.push(s);
        weight.push(cov);
      }
      out[d] = { idx, weight };
    }
    return out;
  }

  function resizeAreaAverage(image, outW, outH) {
    const sw = image.width, sh = image.height, src = image.data;
    const spansX = buildAxisSpans(sw, outW);
    const spansY = buildAxisSpans(sh, outH);
    const dst = new Uint8Array(outW * outH * 4);
    for (let dy = 0; dy < outH; dy++) {
      const ys = spansY[dy];
      for (let dx = 0; dx < outW; dx++) {
        const xs = spansX[dx];
        let sumA = 0, sumR = 0, sumG = 0, sumB = 0;
        for (let yi = 0; yi < ys.idx.length; yi++) {
          const row = ys.idx[yi] * sw * 4;
          const wy = ys.weight[yi];
          for (let xi = 0; xi < xs.idx.length; xi++) {
            const off = row + xs.idx[xi] * 4;
            const a = src[off + 3];
            if (!a) continue;
            const wa = a * xs.weight[xi] * wy;
            sumA += wa;
            sumR += src[off] * wa;
            sumG += src[off + 1] * wa;
            sumB += src[off + 2] * wa;
          }
        }
        const outA = Math.min(255, Math.max(0, Math.round(sumA)));
        const o = (dy * outW + dx) * 4;
        if (outA === 0 || sumA <= 0) continue;
        dst[o] = Math.min(255, Math.max(0, Math.round(sumR / sumA)));
        dst[o + 1] = Math.min(255, Math.max(0, Math.round(sumG / sumA)));
        dst[o + 2] = Math.min(255, Math.max(0, Math.round(sumB / sumA)));
        dst[o + 3] = outA;
      }
    }
    return { width: outW, height: outH, data: dst };
  }

  function buildLookup() {
    const keys = new Map();
    for (const line of DEF_LINES.split('\n')) {
      if (!line) continue;
      const eq = line.indexOf('=');
      if (eq <= 0) continue;
      const key = line.slice(0, eq);
      const id = line.slice(eq + 1);
      if (!keys.has(key)) keys.set(key, id);
    }
    const sortedKeys = Array.from(keys.keys()).sort();
    const stemFirst = new Map();
    const stemMulti = new Set();
    for (const key of sortedKeys) {
      if (!key.endsWith('.png') && !key.endsWith('.tga')) continue;
      const stem = key.slice(0, -4);
      if (!stemFirst.has(stem)) {
        stemFirst.set(stem, keys.get(key));
      } else if (stemFirst.get(stem) !== keys.get(key)) {
        stemMulti.add(stem);
      }
    }
    const stems = new Map();
    for (const [stem, id] of stemFirst) {
      if (!stemMulti.has(stem)) stems.set(stem, id);
    }
    const mobBase = new Map();
    const entityBase = new Map();
    for (const key of sortedKeys) {
      if (!key.endsWith('.png') && !key.endsWith('.tga')) continue;
      const baseWithExt = key.slice(key.lastIndexOf('/') + 1);
      const dot = baseWithExt.lastIndexOf('.');
      const base = dot < 0 ? baseWithExt : baseWithExt.slice(0, dot);
      if (!base) continue;
      if (key.startsWith('mob/')) {
        if (!mobBase.has(base)) mobBase.set(base, keys.get(key));
      } else if (key.startsWith('entity/')) {
        if (!entityBase.has(base)) entityBase.set(base, keys.get(key));
      }
    }
    return { keys, stems, mobBase, entityBase };
  }

  const LOOKUP = buildLookup();

  function stemOfTextureName(name) {
    let low = String(name).toLowerCase();
    if (low.endsWith('.png') || low.endsWith('.tga')) low = low.slice(0, -4);
    return low;
  }

  function baseNameOf(path) {
    const i = path.lastIndexOf('/');
    return i < 0 ? path : path.slice(i + 1);
  }

  function findTextureKey(key, base) {
    const low = key.toLowerCase();
    if (LOOKUP.keys.has(low)) return [LOOKUP.keys.get(low), base];
    const stem = stemOfTextureName(low);
    if (LOOKUP.stems.has(stem)) return [LOOKUP.stems.get(stem), base + 1];
    return null;
  }

  function reverseUnderscoreTokens(name) {
    const parts = name.split('_');
    if (parts.length < 2) return '';
    return parts.slice().reverse().join('_');
  }

  function resolveSingleTexture(texIn) {
    let tex = String(texIn).toLowerCase();
    let hit = findTextureKey(tex, 0);
    if (hit) return hit;
    if (tex.startsWith('gui/title/background/')) {
      const target = 'gui/background/' + tex.slice('gui/title/background/'.length);
      hit = findTextureKey(target, 2);
      if (hit) return hit;
    }
    if (tex.startsWith('ui/panorama_')) {
      const target = 'gui/background/' + tex.slice('ui/'.length);
      hit = findTextureKey(target, 2);
      if (hit) return hit;
    }
    if (tex.startsWith('block/')) {
      tex = 'blocks/' + tex.slice(6);
      hit = findTextureKey(tex, 2);
      if (hit) return hit;
    } else if (tex.startsWith('item/')) {
      tex = 'items/' + tex.slice(5);
      hit = findTextureKey(tex, 2);
      if (hit) return hit;
    } else if (tex.startsWith('ui/')) {
      tex = 'gui/' + tex.slice(3);
      hit = findTextureKey(tex, 2);
      if (hit) return hit;
    }
    if (tex.startsWith('models/armor/')) {
      let rest = tex.slice('models/armor/'.length).split('_layer_').join('_');
      if (rest.startsWith('chainmail_')) rest = 'chain_' + rest.slice('chainmail_'.length);
      hit = findTextureKey('armor/' + rest, 3);
      if (hit) return hit;
    }
    if (tex.startsWith('blocks/')) {
      const name = stemOfTextureName(tex.slice(7));
      let target = ROOT_ALIASES.get(name);
      if (target) {
        hit = findTextureKey(target, 3);
        if (hit) return hit;
      }
      target = BLOCK_ALIASES.get(name);
      if (target) {
        hit = findTextureKey('blocks/' + target, 3);
        if (hit) return hit;
      }
      const reversed = reverseUnderscoreTokens(name);
      if (reversed) {
        hit = findTextureKey('blocks/' + reversed, 3);
        if (hit) return hit;
      }
    }
    if (tex.startsWith('items/')) {
      const name = stemOfTextureName(tex.slice(6));
      let target = ITEM_ALIASES.get(name);
      if (target) {
        hit = findTextureKey('items/' + target, 3);
        if (hit) return hit;
      }
      const reversed = reverseUnderscoreTokens(name);
      if (reversed) {
        hit = findTextureKey('items/' + reversed, 3);
        if (hit) return hit;
      }
    }
    if (tex.startsWith('entity/')) {
      const path = tex.slice(7);
      const base = baseNameOf(tex);
      const bstem = stemOfTextureName(base);
      const nonMobEntity =
        path.startsWith('banner/') || path.startsWith('shield/') ||
        path.startsWith('armorstand/') || path.startsWith('enderdragon/') ||
        path.startsWith('endercrystal/');
      if (!nonMobEntity) {
        hit = findTextureKey('mob/' + base, 4);
        if (hit) return hit;
        if (LOOKUP.mobBase.has(bstem)) return [LOOKUP.mobBase.get(bstem), 4];
        if (!path.includes('/boat/') && !path.includes('villager') && !path.includes('zombie')) {
          if (LOOKUP.entityBase.has(bstem)) return [LOOKUP.entityBase.get(bstem), 4];
        }
      }
      if (path.startsWith('chest/')) {
        let target = null;
        if (bstem === 'normal') target = 'item/chest/normal.png';
        else if (bstem === 'normal_double' || bstem === 'double_normal') target = 'item/chest/double_normal.png';
        else if (bstem === 'trapped') target = 'item/chest/trapped.png';
        else if (bstem === 'trapped_double') target = 'item/chest/trapped_double.png';
        if (target) {
          hit = findTextureKey(target, 4);
          if (hit) return hit;
        }
      }
      if (path === 'arrows.png') {
        hit = findTextureKey('item/arrows.png', 4);
        if (hit) return hit;
      }
      if (path.startsWith('boat/') || path === 'boat.png' || path === 'boat.tga') {
        if (bstem !== 'boat') {
          let wood = bstem;
          if (wood.endsWith('_boat')) wood = wood.slice(0, -5);
          else if (wood.startsWith('boat_')) wood = wood.slice(5);
          const mapped = {
            oak: 'oak', spruce: 'spruce', birch: 'birch', jungle: 'jungle',
            acacia: 'acacia', dark_oak: 'darkoak'
          }[wood];
          if (mapped) {
            hit = findTextureKey('entity/boat/boat_' + mapped + '.png', 4);
            if (hit) return hit;
          }
        }
      }
      if (path.includes('villager')) {
        let prof = bstem;
        if (prof.startsWith('zombie_')) prof = prof.slice(7);
        else if (prof.startsWith('villager_')) prof = prof.slice(9);
        const mapped = VILLAGER_PROFESSIONS.get(prof);
        if (mapped) {
          const target = path.includes('zombie')
            ? 'mob/zombie_villager/zombie_' + mapped + '.png'
            : 'mob/villager/' + mapped + '.png';
          hit = findTextureKey(target, 4);
          if (hit) return hit;
        }
      }
      if (bstem === 'red_mooshroom' || bstem === 'brown_mooshroom') {
        hit = findTextureKey('mob/mooshroom.png', 4);
        if (hit) return hit;
      }
      if (bstem === 'zombie_pigman' || bstem === 'zombified_piglin') {
        hit = findTextureKey('mob/pigzombie.png', 4);
        if (hit) return hit;
      }
      if (bstem === 'snowman' || bstem === 'snow_golem') {
        hit = findTextureKey('mob/snow_golem.png', 4);
        if (hit) return hit;
      }
      if (path.startsWith('cat/') && (bstem === 'black' || bstem === 'allblack')) {
        hit = findTextureKey('mob/cat/blackcat.png', 4);
        if (hit) return hit;
      }
      if (path.startsWith('rabbit/') && bstem === 'black') {
        hit = findTextureKey('mob/rabbit/blackrabbit.png', 4);
        if (hit) return hit;
      }
      if (bstem === 'fishing_hook') {
        hit = findTextureKey('entity/fishhook.png', 4);
        if (hit) return hit;
      }
      if (path.startsWith('pistonarm/') && bstem === 'piston_arm') {
        hit = findTextureKey('entity/pistonarm/pistonArm.png', 4);
        if (hit) return hit;
      }
      if (bstem === 'sign') {
        hit = findTextureKey('item/sign.png', 4);
        if (hit) return hit;
      }
      if (path === 'signs/oak.png') {
        hit = findTextureKey('item/sign.png', 4);
        if (hit) return hit;
      }
    }
    return null;
  }

  function resolveStandardTexturePath(relPath) {
    let rel = String(relPath).replace(/\\/g, '/');
    const low = rel.toLowerCase();
    if (!low.endsWith('.png') && !low.endsWith('.tga')) return [];
    let tex;
    if (low.startsWith('assets/minecraft/textures/')) {
      tex = low.slice('assets/minecraft/textures/'.length);
    } else if (low.startsWith('textures/')) {
      tex = low.slice('textures/'.length);
    } else if (low.startsWith('assets/minecraft/')) {
      const meta = low.slice('assets/minecraft/'.length);
      if (LOOKUP.keys.has(meta)) return [[LOOKUP.keys.get(meta), 0]];
      return [];
    } else {
      return [];
    }
    if (!tex) return [];
    if (tex.startsWith('environment/overworld_cubemap/cubemap_') &&
        tex.length === 43 && tex[38] >= '0' && tex[38] <= '5' &&
        tex.slice(39, 43) === '.png') {
      return [['cubemap.' + tex[38], 0]];
    }
    const single = resolveSingleTexture(tex);
    if (single) return [single];
    if (tex.startsWith('entity/')) {
      const stem = stemOfTextureName(baseNameOf(tex));
      if (stem === 'boat') {
        const out = [];
        for (const w of ['oak', 'spruce', 'birch', 'jungle', 'acacia', 'darkoak']) {
          const hit = findTextureKey('entity/boat/boat_' + w + '.png', 5);
          if (hit) out.push(hit);
        }
        if (out.length) return out;
      }
      if (tex.includes('zombie_villager') &&
          (stem === 'zombie_villager' || stem === 'zombievillager')) {
        const out = [];
        for (const prof of ['butcher', 'farmer', 'librarian', 'priest', 'smith']) {
          const hit = findTextureKey('mob/zombie_villager/zombie_' + prof + '.png', 5);
          if (hit) out.push(hit);
        }
        if (out.length) return out;
      }
    }
    return [];
  }

  function decodeText(data) {
    return new TextDecoder('utf-8').decode(data).replace(/^\uFEFF/, '');
  }

  function parseJsonBytes(data) {
    return JSON.parse(decodeText(data));
  }

  function stripFormatCodes(input) {
    return String(input == null ? '' : input)
      .replace(/&#[0-9a-fA-F]{6}/g, '')
      .replace(/\u00a7./g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function parseByAuthor(description) {
    const clean = stripFormatCodes(description);
    const re = /(^|[^a-z0-9])by(?=$|\s|:|-)[\s:\-]*([^\r\n,;]+)/gi;
    let m;
    while ((m = re.exec(clean))) {
      const author = m[2].trim().slice(0, 48).trim();
      if (author) return author;
    }
    return '';
  }

  function stripArchiveExtension(name) {
    const low = name.toLowerCase();
    for (const ext of ['.mcpack', '.zip', '.mctemplate']) {
      if (low.endsWith(ext) && name.length > ext.length) {
        return name.slice(0, name.length - ext.length);
      }
    }
    return name;
  }

  function fileBaseName(path) {
    const s = String(path).replace(/\\/g, '/');
    const i = s.lastIndexOf('/');
    return i < 0 ? s : s.slice(i + 1);
  }

  function shouldKeepZipEntry(name) {
    const low = name.toLowerCase();
    if (low.endsWith('/')) return false;
    const segs = low.split('/');
    for (const seg of segs) {
      if (seg === '__macosx' || seg === 'mcpatcher' || seg === 'sounds' ||
          seg === 'font' || seg === '.git' || seg === '.ds_store' ||
          seg === 'thumbs.db') return false;
    }
    return low.endsWith('.png') || low.endsWith('.tga') ||
           low.endsWith('.json') || low.endsWith('.mcmeta');
  }

  const SKIP_ENTITY_IDS = new Set([
    'mob.cow', 'mob.cow.mooshroom', 'mob.creeper', 'mob.pig.saddled',
    'mob.spider', 'mob.spider.cave', 'mob.horse.markings.blackdots',
    'mob.horse.markings.white', 'mob.horse.markings.whitefield',
    'mob.horse.markings.whitedots'
  ]);

  async function loadPixels(bytes, fmt) {
    return fmt === 'png' ? await decodePng(bytes) : decodeTga(bytes);
  }

  async function transformTexture(id, bytes, fmt) {
    if (id === 'gui.icons') {
      if (fmt === 'png' && bytes.length >= 24) {
        const w = readU32BE(bytes, 16);
        const h = readU32BE(bytes, 20);
        if (w === 256 && h === 256) return { bytes, ext: 'png' };
      }
      const image = await loadPixels(bytes, fmt);
      const resized = resizeAreaAverage(image, 256, 256);
      return { bytes: await encodePngRgba(256, 256, resized.data), ext: 'png' };
    }
    if (id.startsWith('mob.zombie.villager.') || SKIP_ENTITY_IDS.has(id)) {
      return { skip: 'incompatible modern entity layout' };
    }
    if (id === 'mob.zombie' || id === 'mob.zombie.pig' || id === 'mob.husk') {
      const image = await loadPixels(bytes, fmt);
      if (image.width === image.height && image.width >= 64) {
        const outH = image.height / 2;
        const out = new Uint8Array(image.width * outH * 4);
        out.set(image.data.subarray(0, out.length));
        return { bytes: await encodePngRgba(image.width, outH, out), ext: 'png' };
      }
      if (image.width === 2 * image.height) {
        const out = fmt === 'tga' ? await encodePngRgba(image.width, image.height, image.data) : bytes;
        return { bytes: out, ext: 'png' };
      }
      return { skip: 'incompatible entity texture size' };
    }
    if (id === 'mob.sheep') {
      const image = await loadPixels(bytes, fmt);
      if (image.width === 2 * image.height) {
        const out = new Uint8Array(image.width * image.width * 4);
        out.set(image.data, 0);
        out.set(image.data, image.data.length);
        return { bytes: await encodePngRgba(image.width, image.width, out), ext: 'png' };
      }
      if (image.width === image.height) {
        const out = fmt === 'tga' ? await encodePngRgba(image.width, image.height, image.data) : bytes;
        return { bytes: out, ext: 'png' };
      }
      return { skip: 'incompatible sheep texture size' };
    }
    if (id === 'mob.creeper.armor') {
      const image = await loadPixels(bytes, fmt);
      if (image.width !== image.height) return { skip: 'incompatible creeper armor texture size' };
      const out = fmt === 'tga' ? await encodePngRgba(image.width, image.height, image.data) : bytes;
      return { bytes: out, ext: 'png' };
    }
    if (fmt === 'tga') {
      const image = decodeTga(bytes);
      return { bytes: await encodePngRgba(image.width, image.height, image.data), ext: 'png' };
    }
    return { bytes, ext: 'png' };
  }

  function cleanRootSegments(path) {
    const s = String(path).replace(/\\/g, '/').replace(/^\.\//, '');
    if (!s || s.startsWith('/')) return null;
    const segs = s.split('/');
    if (segs.some(seg => seg === '..')) return null;
    return segs;
  }

  function normalizeEntries(input) {
    const out = [];
    const add = (name, data) => {
      if (typeof name !== 'string' || !name) return;
      const clean = name.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/+/, '');
      if (!shouldKeepZipEntry(clean)) return;
      let bytes = data;
      if (!(bytes instanceof Uint8Array)) {
        if (bytes && bytes.buffer instanceof ArrayBuffer) {
          bytes = new Uint8Array(bytes.buffer, bytes.byteOffset || 0, bytes.byteLength);
        } else {
          bytes = new Uint8Array(bytes || []);
        }
      }
      out.push({ name: clean, data: bytes });
    };
    if (input instanceof Map) {
      for (const [name, data] of input) add(name, data);
    } else if (Array.isArray(input)) {
      for (const e of input) {
        if (Array.isArray(e)) add(e[0], e[1]);
        else if (e && typeof e === 'object') add(e.name, e.data);
      }
    } else if (input && typeof input[Symbol.iterator] === 'function') {
      for (const e of input) {
        if (Array.isArray(e)) add(e[0], e[1]);
        else if (e && typeof e === 'object') add(e.name, e.data);
      }
    }
    return out;
  }

  async function convertEntries(input, options) {
    return convertDecodedEntries(normalizeEntries(input), options);
  }

  async function convertArchive(input, options) {
    const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
    const entries = await readZip(bytes, shouldKeepZipEntry);
    return convertDecodedEntries(entries, options);
  }

  async function convertDecodedEntries(entries, options) {
    const opts = options || {};
    const filename = fileBaseName(opts.filename || opts.name || 'pack.zip');
    const byLower = new Map();
    for (const e of entries) {
      const low = e.name.toLowerCase();
      byLower.set(low, e);
    }

    function entryAt(prefixLower, path) {
      const rel = String(path).replace(/\\/g, '/');
      const full = (prefixLower + rel).toLowerCase();
      return byLower.get(full) || null;
    }

    function manifestObject(prefixLower, file) {
      const e = byLower.get((prefixLower + file).toLowerCase());
      if (!e) return null;
      try { return parseJsonBytes(e.data); } catch (_) { return null; }
    }

    function isCustomRoot(prefixLower) {
      const m = manifestObject(prefixLower, 'manifest.json');
      return !!(m && typeof m === 'object' && ('pack_id' in m || 'textures' in m));
    }

    function isStandardRoot(prefixLower) {
      if (byLower.has((prefixLower + 'pack.mcmeta').toLowerCase())) return true;
      const m = manifestObject(prefixLower, 'manifest.json');
      return !!(m && typeof m === 'object' && m.header && typeof m.header === 'object');
    }

    let root = '';
    let native = false;
    let standard = false;
    if (isCustomRoot('')) {
      native = true;
    } else if (isStandardRoot('')) {
      standard = true;
    } else {
      const dirs = new Set();
      for (const e of entries) {
        const i = e.name.indexOf('/');
        if (i > 0) dirs.add(e.name.slice(0, i));
      }
      const matches = [];
      for (const d of dirs) {
        const low = d.toLowerCase();
        if (low === '__macosx' || low === '.git' || d.startsWith('.')) continue;
        const prefix = d + '/';
        if (isCustomRoot(prefix)) matches.push({ dir: d, custom: true });
        else if (isStandardRoot(prefix)) matches.push({ dir: d, custom: false });
      }
      if (matches.length > 1) {
        throw new Error('Archive contains more than one pack folder.');
      }
      if (matches.length === 1) {
        root = matches[0].dir;
        native = matches[0].custom;
        standard = !matches[0].custom;
      } else {
        const textureDirs = new Set();
        for (const e of entries) {
          const m = /^(?:(.+?)\/)?(?:assets\/minecraft\/)?textures\//i.exec(e.name);
          if (m) textureDirs.add(m[1] || '');
        }
        const validDirs = [...textureDirs].filter(d => !d.split('/').some(seg => seg.startsWith('.') || seg.toLowerCase() === '__macosx'));
        if (validDirs.length !== 1) {
          throw new Error('No Java, Bedrock, or Fengus pack manifest found.');
        }
        root = validDirs[0];
        standard = true;
      }
    }
    const prefix = root ? root + '/' : '';
    const prefixLower = prefix.toLowerCase();

    const displayStem = stripFormatCodes(stripArchiveExtension(filename)) || 'resource_pack';
    let iconEntry = null;
    async function loadIcon() {
      const a = byLower.get((prefixLower + 'pack_icon.png').toLowerCase());
      const b = byLower.get((prefixLower + 'pack.png').toLowerCase());
      const e = a || b;
      if (!e) return null;
      iconEntry = e;
      return { bytes: e.data, name: fileBaseName(e.name) };
    }

    const result = {
      kind: 'bedrock',
      isNative: native,
      pack: { id: '', name: displayStem, description: displayStem, author: 'Unknown' },
      icon: null,
      textures: [],
      skipped: []
    };

    if (native) {
      const manifest = manifestObject(prefixLower, 'manifest.json');
      if (!manifest || typeof manifest !== 'object') throw new Error('Invalid Fengus manifest.json');
      const id = typeof manifest.pack_id === 'string' ? manifest.pack_id.trim() : '';
      if (!id || id === 'vanilla') throw new Error('Invalid Fengus pack_id');
      const name = typeof manifest.name === 'string' ? manifest.name.trim() : '';
      const desc = typeof manifest.description === 'string' ? manifest.description.trim() : '';
      const author = typeof manifest.author === 'string' ? manifest.author.trim() : '';
      if (!name || !desc || !author) throw new Error('Invalid Fengus manifest fields');
      if (!manifest.textures || typeof manifest.textures !== 'object' || Array.isArray(manifest.textures)) {
        throw new Error('Invalid Fengus manifest textures');
      }
      result.kind = 'fengus';
      result.pack = { id, name, description: desc, author };
      result.icon = await loadIcon();
      const ids = Object.keys(manifest.textures).sort();
      for (const texId of ids) {
        if (!texId.trim()) continue;
        if (!/^[A-Za-z0-9_.\-]+$/.test(texId)) {
          result.skipped.push({ id: texId, path: String(manifest.textures[texId]), reason: 'invalid texture id' });
          continue;
        }
        const rel = manifest.textures[texId];
        if (typeof rel !== 'string') continue;
        const segs = cleanRootSegments(rel.trim());
        if (!segs) continue;
        const entry = byLower.get((prefixLower + segs.join('/')).toLowerCase());
        if (!entry) {
          result.skipped.push({ id: texId, path: rel, reason: 'missing file in archive' });
          continue;
        }
        let ext = 'bin';
        const base = fileBaseName(entry.name);
        const dot = base.lastIndexOf('.');
        if (dot > 0) ext = base.slice(dot + 1).toLowerCase();
        result.textures.push({
          id: texId,
          bytes: entry.data,
          ext,
          name: base,
          sourcePath: String(rel).trim(),
          srcExt: ext,
          converted: null
        });
      }
      result.textures.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
      return result;
    }

    const manifest = manifestObject(prefixLower, 'manifest.json');
    const mcmeta = manifestObject(prefixLower, 'pack.mcmeta');
    let rawName = '';
    let rawDescription = '';
    let rawAuthor = '';
    const bed = !!(manifest && manifest.header && typeof manifest.header === 'object');
    if (bed) {
      result.kind = 'bedrock';
      const h = manifest.header;
      if (typeof h.name === 'string') rawName = h.name;
      if (typeof h.description === 'string') rawDescription = h.description;
      if (typeof h.author === 'string') rawAuthor = h.author;
    } else if (mcmeta && mcmeta.pack && typeof mcmeta.pack === 'object') {
      result.kind = 'java';
      const d = mcmeta.pack.description;
      if (typeof d === 'string') rawDescription = d;
      else if (d && typeof d === 'object' && typeof d.text === 'string') rawDescription = d.text;
    }
    let name = stripFormatCodes(rawName) || displayStem;
    let description = stripFormatCodes(rawDescription) || name;
    let author = stripFormatCodes(rawAuthor) || parseByAuthor(rawDescription) || 'Unknown';
    result.pack = { id: '', name, description, author };
    result.icon = await loadIcon();

    const files = [];
    for (const e of entries) {
      const low = e.name.toLowerCase();
      if (prefixLower && !low.startsWith(prefixLower)) continue;
      const rel = prefixLower ? low.slice(prefixLower.length) : low;
      if (!rel || rel.endsWith('/')) continue;
      if (rel.split('/').length > 13) continue;
      const base = baseFile(rel);
      if (base.startsWith('.') || base === 'thumbs.db') continue;
      files.push({ rel, lower: rel, entry: e });
    }
    function baseFile(p) {
      const i = p.lastIndexOf('/');
      return i < 0 ? p : p.slice(i + 1);
    }
    files.sort((a, b) => (a.lower < b.lower ? -1 : a.lower > b.lower ? 1 : 0));
    const best = new Map();
    for (const f of files) {
      const resolved = resolveStandardTexturePath(f.lower);
      for (const [id, prio] of resolved) {
        const cur = best.get(id);
        if (!cur || prio < cur.prio || (prio === cur.prio && f.lower < cur.rel)) {
          best.set(id, { prio, rel: f.lower, entry: f.entry });
        }
      }
    }
    const ids = Array.from(best.keys()).sort();
    const outcomes = new Array(ids.length);
    async function convertOne(index) {
      const id = ids[index];
      const src = best.get(id);
      const data = src.entry.data;
      const fmt = detectImageFormat(data);
      if (!fmt) {
        return { skip: { id, path: src.rel, reason: 'not a PNG or TGA image' } };
      }
      try {
        const converted = await transformTexture(id, data, fmt);
        if (converted.skip) {
          return { skip: { id, path: src.rel, reason: converted.skip } };
        }
        return {
          texture: {
            id,
            bytes: converted.bytes,
            ext: converted.ext,
            name: baseFile(src.entry.name),
            sourcePath: src.rel,
            srcExt: fmt,
            converted: fmt !== converted.ext ? fmt + '\u2192' + converted.ext : null
          }
        };
      } catch (e) {
        return { skip: { id, path: src.rel, reason: e && e.message ? e.message : 'image conversion failed' } };
      }
    }
    const hw = (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) || 4;
    const workers = Math.max(1, Math.min(4, hw, ids.length));
    let nextIndex = 0;
    async function worker() {
      while (true) {
        const index = nextIndex++;
        if (index >= ids.length) return;
        outcomes[index] = await convertOne(index);
      }
    }
    await Promise.all(Array.from({ length: workers }, () => worker()));
    for (const outcome of outcomes) {
      if (!outcome) continue;
      if (outcome.skip) result.skipped.push(outcome.skip);
      else if (outcome.texture) result.textures.push(outcome.texture);
    }
    if (!result.textures.length) {
      throw new Error('No supported textures found in this pack.');
    }
    return result;
  }

  return {
    makeZip,
    readZip,
    decodePng,
    encodePngRgba,
    decodeTga,
    detectImageFormat,
    resizeAreaAverage,
    resolveStandardTexturePath,
    convertArchive,
    convertEntries,
    stripFormatCodes
  };
});
