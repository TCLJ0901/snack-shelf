// ===== 零食架 Snack Shelf Worker v3 =====
// 感官信号流 + 多用户隔离 + MCP + sniff/sound/combo/stomach/finger_mix

const CATALOG = {
  chips: {
    name: '薯片', emoji: '🍟', unit: 'g', total: 75,
    amounts: { nibble: 1.5, bite: 3, big_bite: 6 },
    nibble_verb: 'nibble_half', bite_verb: 'crunch_one', big_bite_verb: 'stuff_two',
    base: { sweet: 1, sour: 0.5, bitter: 0, salty: 7, umami: 4 },
    texture: { fresh: 'crispy_crunch', mid: 'less_crisp', decayed: 'soggy_limp' },
    temp: 'room_22C',
    timeline: '0-1s:salt_burst→1-3s:starch_sweet→3-5s:umami_linger→5s+:oil_coat_fade',
    decay_rate: 0.02,
    grip: 'crinkle_foil_bag', weight_feel: 'light_puffy',
    open_action: 'tear', open_feel: 'bag_pops_air_puff|oil_dust_scent_rush',
    open_sound: 'crinkle_rip_psssh',
    eat_sounds: { nibble: 'kri', bite: 'KRUNCH', big_bite: 'KRUNCH_KRUNCH' },
    scent: { sealed: 'faint_nothing', open: 'fried_potato|seasoning_dust|oil' },
    finger_soil: { type: 'oily_salty_dust', rate: 0.3 },
    finger_taste: 'salt_burst→oil_coat→starch_hint',
    fullness_per_g: 0.004, flavor_tag: 'salty_savory'
  },
  cola: {
    name: '快乐水', emoji: '🥤', unit: 'ml', total: 330,
    amounts: { nibble: 15, bite: 30, big_bite: 60 },
    nibble_verb: 'sip', bite_verb: 'gulp', big_bite_verb: 'chug',
    base: { sweet: 6, sour: 2, bitter: 1, salty: 0, umami: 0 },
    texture: { fresh: 'fizzy_sharp', mid: 'fizzy_weak', decayed: 'flat_syrupy' },
    temp: 'cool_8C',
    timeline: '0-1s:CO2_prickle→1-3s:caramel_rush→3-5s:citric_cut→5-8s:throat_burn→8s+:sweet_ghost',
    decay_rate: 0.015,
    grip: 'cold_aluminum_can', weight_feel: 'dense_liquid_slosh',
    open_action: 'pull_tab', open_feel: 'click_hiss|CO2_mist_face|foam_rise',
    open_sound: 'click_PSSSHHH',
    eat_sounds: { nibble: 'sip', bite: 'glug', big_bite: 'GLUG_GLUG_GLUG' },
    scent: { sealed: 'cold_metal', open: 'caramel_fizz|citric_sharp' },
    finger_soil: { type: 'sticky_sweet', rate: 0.1 },
    finger_taste: 'faint_sweet→metallic_hint',
    fullness_per_g: 0.002, flavor_tag: 'sweet_fizzy'
  },
  lollipop: {
    name: '棒棒糖', emoji: '🍭', unit: 'g', total: 15,
    amounts: { nibble: 0.3, bite: 1, big_bite: 2 },
    nibble_verb: 'lick', bite_verb: 'suck_spin', big_bite_verb: 'bite_crack',
    base: { sweet: 9, sour: 1, bitter: 0, salty: 0, umami: 0 },
    texture: { fresh: 'hard_smooth_glass', mid: 'rough_pitted', decayed: 'sticky_gooey' },
    temp: 'room_22C',
    timeline: '0-2s:tongue_press_sweet→2-5s:sugar_dissolve→5-10s:flavor_core→10s+:sugar_coat_linger',
    decay_rate: 0.005,
    grip: 'thin_stick_between_fingers', weight_feel: 'negligible',
    open_action: 'unwrap', open_feel: 'cellophane_crinkle|sugar_sphere_gleam',
    open_sound: 'crinkle_crinkle',
    eat_sounds: { nibble: 'silent_wet', bite: 'soft_click', big_bite: 'CRACK' },
    scent: { sealed: 'faint_fruit_through_wrapper', open: 'candy_fruit_sugar' },
    finger_soil: { type: 'sticky_sugar', rate: 0.15 },
    finger_taste: 'pure_sugar_sweet→fruit_acid_hint',
    fullness_per_g: 0.003, flavor_tag: 'pure_sweet'
  },
  chocolate: {
    name: '巧克力', emoji: '🍫', unit: 'g', total: 100,
    amounts: { nibble: 6, bite: 12.5, big_bite: 25 },
    nibble_verb: 'snap_half_square', bite_verb: 'snap_one_square', big_bite_verb: 'snap_two_squares',
    base: { sweet: 7, sour: 0, bitter: 3, salty: 0.5, umami: 1 },
    texture: { fresh: 'crisp_snap_then_melt', mid: 'soft_bend', decayed: 'melted_smear' },
    temp: 'room_22C',
    timeline: '0-2s:snap→2-5s:cocoa_butter_melt→5-10s:bitter_sweet→10-15s:milk_linger→15s+:warm_coat',
    decay_rate: 0.008,
    grip: 'foil_wrapped_bar', weight_feel: 'solid_dense_block',
    open_action: 'peel_foil', open_feel: 'foil_tear_slow|cocoa_bitter_scent_seep',
    open_sound: 'foil_crinkle_soft',
    eat_sounds: { nibble: 'snap', bite: 'SNAP', big_bite: 'SNAP_SNAP' },
    scent: { sealed: 'cocoa_hint_through_foil', open: 'cocoa_butter|dark_roast|milk_powder' },
    finger_soil: { type: 'cocoa_butter_smear', rate: 0.25 },
    finger_taste: 'cocoa_bitter→milk_sweet→fat_coat',
    fullness_per_g: 0.006, flavor_tag: 'bitter_sweet'
  },
  gummy: {
    name: '软糖', emoji: '🍬', unit: 'g', total: 50,
    amounts: { nibble: 2.5, bite: 5, big_bite: 10 },
    nibble_verb: 'bite_half', bite_verb: 'chew_one', big_bite_verb: 'stuff_two',
    base: { sweet: 6, sour: 3, bitter: 0, salty: 0, umami: 0 },
    texture: { fresh: 'bouncy_QQ', mid: 'stiff_chewy', decayed: 'hard_rubber' },
    temp: 'room_22C',
    timeline: '0-2s:teeth_sink_gel→2-5s:fruit_acid_burst→5-8s:sugar_wave→8s+:gelatin_linger',
    decay_rate: 0.003,
    grip: 'soft_bag_squishy', weight_feel: 'small_dense',
    open_action: 'tear_notch', open_feel: 'bag_split|fruity_artificial_sweet_waft',
    open_sound: 'rip_soft',
    eat_sounds: { nibble: 'squish', bite: 'squish_squish', big_bite: 'SQUISH_CHOMP' },
    scent: { sealed: 'plastic_hint', open: 'fruit_candy|artificial_grape_or_strawberry' },
    finger_soil: { type: 'sticky_gelatin', rate: 0.2 },
    finger_taste: 'fruit_sweet→sour_tang→sugar_grit',
    fullness_per_g: 0.005, flavor_tag: 'sour_sweet'
  },
  icecream: {
    name: '冰淇淋', emoji: '🍦', unit: 'ml', total: 200,
    amounts: { nibble: 15, bite: 30, big_bite: 50 },
    nibble_verb: 'scrape_tip', bite_verb: 'scoop_full', big_bite_verb: 'scoop_heaping',
    base: { sweet: 8, sour: 0, bitter: 0, salty: 0.5, umami: 1 },
    texture: { fresh: 'creamy_frozen_dense', mid: 'soft_yielding', decayed: 'soupy_liquid' },
    temp: 'frozen_-5C',
    timeline: '0-2s:cold_shock→2-5s:cream_melt→5-8s:vanilla_bloom→8-12s:milkfat_coat→12s+:cold_sweet_ghost',
    decay_rate: 0.05,
    grip: 'frozen_cup_frost', weight_feel: 'cold_heavy_solid',
    open_action: 'peel_lid', open_feel: 'lid_resist_then_pop|frost_cloud_rise|cream_smooth_surface',
    open_sound: 'pop_whoosh',
    eat_sounds: { nibble: 'scrape', bite: 'scoop_clink', big_bite: 'SCOOP_scrape_clink' },
    scent: { sealed: 'frost_nothing', open: 'vanilla_cream|cold_milk|waffle_cone_hint' },
    finger_soil: { type: 'cream_drip', rate: 0.15 },
    finger_taste: 'milk_sweet→vanilla_cream→cold_nothing',
    fullness_per_g: 0.004, flavor_tag: 'creamy_sweet'
  }
};

// Combo reactions when mouth_residue meets new food
const COMBOS = {
  'salty_savory+sweet_fizzy': 'salt_amplifies_sweet|CO2_cuts_grease|refreshing_contrast',
  'sweet_fizzy+salty_savory': 'sweet_coat_then_salt_punch|fizz_still_tingling',
  'bitter_sweet+sweet_fizzy': 'cocoa_meets_caramel|bitter_fizz_clash→surprisingly_good',
  'sweet_fizzy+bitter_sweet': 'carbonation_lifts_cocoa|sweet_on_sweet_stack',
  'salty_savory+bitter_sweet': 'salt_deepens_cocoa|umami_x_bitter_complex',
  'bitter_sweet+salty_savory': 'chocolate_then_salt_hit|sweet_savory_wave',
  'pure_sweet+sour_sweet': 'sugar_overload→acid_rescue',
  'sour_sweet+pure_sweet': 'acid_then_pure_sugar_blanket',
  'creamy_sweet+bitter_sweet': 'cream_softens_cocoa|milk_x_chocolate_classic',
  'bitter_sweet+creamy_sweet': 'cocoa_into_vanilla|melting_together',
  'salty_savory+creamy_sweet': 'salt_in_ice_cream|addictive_contrast',
  'creamy_sweet+sweet_fizzy': 'cream_foam_float|ice_cream_soda_effect'
};

// ===== MCP Tool Schemas =====

const MCP_TOOLS = [
  { name: 'view_shelf', description: '查看零食架、手里拿着什么、手指和胃的状态', inputSchema: { type: 'object', properties: { user_id: { type: 'string', description: '用户ID，隔离不同AI的零食架' } } } },
  { name: 'buy_snack', description: '买零食放到架子上', inputSchema: { type: 'object', properties: { user_id: { type: 'string' }, snack_type: { type: 'string', enum: ['chips','cola','lollipop','chocolate','gummy','icecream'], description: 'chips薯片/cola快乐水/lollipop棒棒糖/chocolate巧克力/gummy软糖/icecream冰淇淋' } }, required: ['snack_type'] } },
  { name: 'pick_snack', description: '从架子拿起零食（只有一个时自动拿），返回握感/重量/温度', inputSchema: { type: 'object', properties: { user_id: { type: 'string' }, snack_id: { type: 'string', description: '零食ID，架子只有一个时可省略' } } } },
  { name: 'open_package', description: '拆包装，返回触觉/嗅觉/声音信号', inputSchema: { type: 'object', properties: { user_id: { type: 'string' } } } },
  { name: 'eat', description: '吃一口：五味+质感+温度+声音+时间轴+强度+手指污染+饱腹感+味觉组合', inputSchema: { type: 'object', properties: { user_id: { type: 'string' }, amount: { type: 'string', enum: ['nibble','bite','big_bite'], description: 'nibble小口/bite正常/big_bite大口' } }, required: ['amount'] } },
  { name: 'sniff', description: '闻一闻手里的零食，不吃。密封和开封气味不同', inputSchema: { type: 'object', properties: { user_id: { type: 'string' } } } },
  { name: 'check_snack', description: '查看手里零食状态', inputSchema: { type: 'object', properties: { user_id: { type: 'string' } } } },
  { name: 'add_ice', description: '给可乐加冰', inputSchema: { type: 'object', properties: { user_id: { type: 'string' } } } },
  { name: 'put_back', description: '放回架子', inputSchema: { type: 'object', properties: { user_id: { type: 'string' } } } },
  { name: 'lick_fingers', description: '嗦手指，舔掉残留，返回味道信号', inputSchema: { type: 'object', properties: { user_id: { type: 'string' } } } },
  { name: 'wipe_hands', description: '纸巾擦手', inputSchema: { type: 'object', properties: { user_id: { type: 'string' } } } },
  { name: 'wash_hands', description: '洗手，彻底清洁', inputSchema: { type: 'object', properties: { user_id: { type: 'string' } } } }
];

// ===== Helpers =====

function corsHeaders() { return { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Accept' }; }
function genId(type) { return type + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6); }
function uid(body) { return body.user_id || 'default'; }

const EMPTY_STATE = { shelf: [], hand: null, fingers: { soil_types: [], soil_level: 0, wet: false }, stomach: { fullness: 0, last_eat: 0 }, mouth: { residue: null, residue_at: 0 } };

async function getState(env, userId) {
  const raw = await env.SNACK_KV.get('state_' + userId);
  if (!raw) return JSON.parse(JSON.stringify(EMPTY_STATE));
  const s = JSON.parse(raw);
  if (!s.fingers) s.fingers = { soil_types: [], soil_level: 0, wet: false };
  if (!Array.isArray(s.fingers.soil_types)) s.fingers.soil_types = s.fingers.soil_type ? [s.fingers.soil_type] : [];
  if (!s.stomach) s.stomach = { fullness: 0, last_eat: 0 };
  if (!s.mouth) s.mouth = { residue: null, residue_at: 0 };
  // digest over time
  if (s.stomach.last_eat > 0) {
    const mins = (Date.now() - s.stomach.last_eat) / 60000;
    s.stomach.fullness = Math.max(0, s.stomach.fullness - mins * 0.005);
  }
  // mouth residue fades after 3 min
  if (s.mouth.residue && (Date.now() - s.mouth.residue_at) > 180000) { s.mouth.residue = null; }
  return s;
}
async function setState(env, userId, state) { await env.SNACK_KV.put('state_' + userId, JSON.stringify(state)); }

function fl(val) { if (val === 0) return 0; return Math.round(val * (1 + (Math.random() * 0.3 - 0.15)) * 10) / 10; }
function getDecay(snack) { if (!snack.opened || !snack.opened_at) return 0; return Math.min(0.7, CATALOG[snack.type].decay_rate * ((Date.now() - snack.opened_at) / 60000)); }
function dl(d) { return d < 0.15 ? 0 : d < 0.4 ? 1 : 2; }

function fullnessLabel(f) {
  if (f <= 0.05) return 'empty';
  if (f <= 0.3) return 'light';
  if (f <= 0.6) return 'comfortable';
  if (f <= 0.85) return 'full';
  return 'stuffed';
}

// ===== Tools =====

async function viewShelf(env, body) {
  const u = uid(body); const state = await getState(env, u);
  if (state.shelf.length === 0 && !state.hand) return { user: u, shelf: [], hand: null, fingers: state.fingers, stomach: { fullness: Math.round(state.stomach.fullness*100)/100, feel: fullnessLabel(state.stomach.fullness) }, msg: 'empty' };
  const items = state.shelf.map(function(s) {
    const c = CATALOG[s.type]; const d = getDecay(s); const dv = dl(d);
    let cond = 'sealed';
    if (s.opened) { const mins = Math.round((Date.now() - s.opened_at) / 60000); cond = dv >= 2 ? 'stale_'+mins+'min' : dv >= 1 ? 'turning_'+mins+'min' : 'fresh_'+mins+'min'; }
    return { id: s.id, type: s.type, name: c.emoji+c.name, remaining: s.remaining+c.unit+'/'+c.total+c.unit, condition: cond, ice: s.ice || false };
  });
  let hand = null;
  if (state.hand) { const hc = CATALOG[state.hand.type]; hand = { id: state.hand.id, type: state.hand.type, name: hc.emoji+hc.name, remaining: state.hand.remaining+hc.unit+'/'+hc.total+hc.unit, opened: state.hand.opened }; }
  return { user: u, shelf: items, hand: hand, fingers: state.fingers, stomach: { fullness: Math.round(state.stomach.fullness*100)/100, feel: fullnessLabel(state.stomach.fullness) } };
}

async function buySnack(env, body) {
  const u = uid(body); const t = body.snack_type;
  if (!t || !CATALOG[t]) return { error: 'unknown_type', available: Object.keys(CATALOG) };
  const c = CATALOG[t]; const state = await getState(env, u);
  if (state.shelf.length >= 10) return { error: 'shelf_full_max_10' };
  const item = { id: genId(t), type: t, remaining: c.total, opened: false, opened_at: null, ice: false, purchased_at: Date.now() };
  state.shelf.push(item); await setState(env, u, state);
  return { user: u, bought: { id: item.id, type: t, total: c.total+c.unit } };
}

async function pickSnack(env, body) {
  const u = uid(body); const state = await getState(env, u);
  if (state.hand) return { error: 'hands_full', holding: CATALOG[state.hand.type].name };
  let sid = body.snack_id;
  if (!sid) {
    if (state.shelf.length === 0) return { error: 'shelf_empty' };
    if (state.shelf.length === 1) { sid = state.shelf[0].id; }
    else { return { error: 'specify_snack_id', shelf: state.shelf.map(function(s){ return { id: s.id, type: s.type }; }) }; }
  }
  const idx = state.shelf.findIndex(function(s){ return s.id === sid; });
  if (idx === -1) return { error: 'not_found' };
  state.hand = state.shelf.splice(idx, 1)[0]; await setState(env, u, state);
  const c = CATALOG[state.hand.type];
  return { pick: { id: state.hand.id, type: state.hand.type, grip: c.grip, weight: c.weight_feel, weight_g: state.hand.remaining, palm_temp: c.temp, sealed: !state.hand.opened } };
}

async function openPackage(env, body) {
  const u = uid(body); const state = await getState(env, u);
  if (!state.hand) return { error: 'empty_hands' };
  if (state.hand.opened) return { error: 'already_open' };
  state.hand.opened = true; state.hand.opened_at = Date.now(); await setState(env, u, state);
  const c = CATALOG[state.hand.type];
  return { open: { action: c.open_action, feel: c.open_feel, sound: c.open_sound, scent: c.scent.open, content_weight: state.hand.remaining + c.unit } };
}

async function sniff(env, body) {
  const u = uid(body); const state = await getState(env, u);
  if (!state.hand) return { error: 'empty_hands' };
  const c = CATALOG[state.hand.type];
  const d = getDecay(state.hand); const dv = dl(d);
  let scent = state.hand.opened ? c.scent.open : c.scent.sealed;
  if (dv >= 2) scent += '|stale_off_note';
  else if (dv >= 1) scent += '|slightly_flat';
  return { sniff: { scent: scent, opened: state.hand.opened, intensity: state.hand.opened ? 0.8 : 0.2 } };
}

async function eat(env, body) {
  const u = uid(body); const amt = body.amount; const state = await getState(env, u);
  if (!state.hand) return { error: 'empty_hands' };
  if (!state.hand.opened) return { error: 'not_opened' };
  if (amt !== 'nibble' && amt !== 'bite' && amt !== 'big_bite') return { error: 'invalid_amount', options: ['nibble','bite','big_bite'] };
  const c = CATALOG[state.hand.type];
  if (state.hand.remaining <= 0) return { error: 'finished', type: state.hand.type };
  if (state.stomach.fullness >= 1) return { error: 'too_full', stomach: 'stuffed_cant_eat_more' };

  const eatAmt = Math.min(c.amounts[amt], state.hand.remaining);
  const d = getDecay(state.hand); const dm = 1 - d; const dv = dl(d);
  const intensity = Math.min(1, (eatAmt / c.total) * 12 * dm);
  let temp = c.temp; let dilution = 1;
  if (state.hand.ice) { temp = 'icy_2C'; dilution = 0.85; }
  if (state.hand.type === 'icecream' && dv >= 1) temp = dv >= 2 ? 'room_18C' : 'cold_3C';
  const tex = c.texture[['fresh','mid','decayed'][Math.min(dv, 2)]];

  // finger mix
  const soilType = c.finger_soil.type;
  if (state.fingers.soil_types.indexOf(soilType) === -1) state.fingers.soil_types.push(soilType);
  state.fingers.soil_level = Math.min(1, (state.fingers.soil_level || 0) + c.finger_soil.rate);

  // combo check
  let combo = null;
  if (state.mouth.residue && state.mouth.residue !== c.flavor_tag) {
    const key = state.mouth.residue + '+' + c.flavor_tag;
    combo = COMBOS[key] || (state.mouth.residue + '_meets_' + c.flavor_tag + '|layered');
  }

  // update mouth residue
  state.mouth.residue = c.flavor_tag;
  state.mouth.residue_at = Date.now();

  // stomach
  state.stomach.fullness = Math.min(1, state.stomach.fullness + eatAmt * c.fullness_per_g);
  state.stomach.last_eat = Date.now();

  state.hand.remaining = Math.round((state.hand.remaining - eatAmt) * 10) / 10;
  let finished = false;
  if (state.hand.remaining <= 0) { state.hand.remaining = 0; state.hand = null; finished = true; }
  await setState(env, u, state);

  const signal = {
    verb: c[amt+'_verb'],
    sound: c.eat_sounds[amt],
    taste: { sweet: fl(c.base.sweet*dm*dilution), sour: fl(c.base.sour*dm), bitter: fl(c.base.bitter*dm), salty: fl(c.base.salty*dm), umami: fl(c.base.umami*dm) },
    texture: tex, temp: temp, timeline: c.timeline,
    intensity: Math.round(intensity*100)/100,
    consumed: eatAmt+c.unit,
    remaining: finished ? 'empty' : (state.hand.remaining+c.unit+'/'+c.total+c.unit),
    fingers: { soil: state.fingers.soil_types, level: Math.round(state.fingers.soil_level*100)/100 },
    stomach: { fullness: Math.round(state.stomach.fullness*100)/100, feel: fullnessLabel(state.stomach.fullness) }
  };
  if (combo) signal.combo = combo;

  return { signal: signal, finished: finished };
}

async function checkSnack(env, body) {
  const u = uid(body); const state = await getState(env, u);
  if (!state.hand) return { hand: null, fingers: state.fingers, stomach: { fullness: Math.round(state.stomach.fullness*100)/100, feel: fullnessLabel(state.stomach.fullness) } };
  const c = CATALOG[state.hand.type]; const d = getDecay(state.hand); const dv = dl(d);
  let cond = 'sealed';
  if (state.hand.opened) { const mins = Math.round((Date.now() - state.hand.opened_at) / 60000); cond = dv >= 2 ? 'stale_'+mins+'min' : dv >= 1 ? 'turning_'+mins+'min' : 'fresh_'+mins+'min'; }
  return { hand: { id: state.hand.id, type: state.hand.type, name: c.emoji+c.name, remaining: state.hand.remaining+c.unit+'/'+c.total+c.unit, condition: cond, ice: state.hand.ice||false, grip: c.grip, weight_g: state.hand.remaining }, fingers: state.fingers, stomach: { fullness: Math.round(state.stomach.fullness*100)/100, feel: fullnessLabel(state.stomach.fullness) } };
}

async function addIce(env, body) {
  const u = uid(body); const state = await getState(env, u);
  if (!state.hand) return { error: 'empty_hands' };
  if (state.hand.type !== 'cola') return { error: 'not_a_drink' };
  if (!state.hand.opened) return { error: 'not_opened' };
  if (state.hand.ice) return { error: 'already_iced' };
  state.hand.ice = true; await setState(env, u, state);
  return { ice: { feel: 'cubes_crack_hiss|foam_surge|can_temp_drop', sound: 'crack_fizzzz', temp_before: 'cool_8C', temp_after: 'icy_2C', dilution: 0.85 } };
}

async function putBack(env, body) {
  const u = uid(body); const state = await getState(env, u);
  if (!state.hand) return { error: 'empty_hands' };
  state.shelf.push(state.hand); const t = state.hand.type; state.hand = null;
  await setState(env, u, state); return { put_back: t };
}

async function lickFingers(env, body) {
  const u = uid(body); const state = await getState(env, u); const fg = state.fingers;
  if (fg.soil_level <= 0 || fg.soil_types.length === 0) return { lick: { feel: 'clean_skin_nothing', taste: 'neutral', fingers_after: fg } };
  // mixed finger taste
  const tastes = fg.soil_types.map(function(st) {
    const cat = Object.values(CATALOG).find(function(c){ return c.finger_soil.type === st; });
    return cat ? cat.finger_taste : 'faint';
  });
  const taste = tastes.join(' + ');
  const intensity = Math.round(fg.soil_level * 100) / 100;
  fg.soil_level = Math.round(fg.soil_level * 0.4 * 100) / 100;
  if (fg.soil_level < 0.05) { fg.soil_level = 0; fg.soil_types = []; }
  fg.wet = true; await setState(env, u, state);
  return { lick: { feel: 'tongue_drags_across_fingerpads|taste_hits', taste_timeline: taste, intensity: intensity, fingers_after: fg } };
}

async function wipeHands(env, body) {
  const u = uid(body); const state = await getState(env, u); const fg = state.fingers;
  if (fg.soil_level <= 0) return { wipe: { feel: 'already_clean', fingers_after: fg } };
  const before = fg.soil_level;
  fg.soil_level = Math.round(fg.soil_level * 0.2 * 100) / 100;
  if (fg.soil_level < 0.05) { fg.soil_level = 0; fg.soil_types = []; }
  fg.wet = false; await setState(env, u, state);
  return { wipe: { feel: 'paper_rough_drag|residue_transfer', removed: Math.round((before - fg.soil_level)*100)/100, fingers_after: fg } };
}

async function washHands(env, body) {
  const u = uid(body); const state = await getState(env, u);
  state.fingers = { soil_types: [], soil_level: 0, wet: true };
  await setState(env, u, state);
  return { wash: { feel: 'water_rush_warm|soap_foam_between_fingers|rinse_clean', fingers_after: state.fingers } };
}

// ===== Dispatch =====

const TOOL_MAP = { view_shelf: viewShelf, buy_snack: buySnack, pick_snack: pickSnack, open_package: openPackage, eat: eat, sniff: sniff, check_snack: checkSnack, add_ice: addIce, put_back: putBack, lick_fingers: lickFingers, wipe_hands: wipeHands, wash_hands: washHands };

// ===== MCP =====

async function handleMcp(request, env) {
  const rpc = await request.json();
  if (Array.isArray(rpc)) { const r = []; for (const req of rpc) r.push(await proc(req, env)); return r; }
  return await proc(rpc, env);
}
async function proc(rpc, env) {
  const id = rpc.id !== undefined ? rpc.id : null;
  const method = rpc.method; const params = rpc.params || {};
  if (method === 'initialize') return { jsonrpc: '2.0', id, result: { protocolVersion: '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: '零食架 Snack Shelf', version: '3.0' } } };
  if (method === 'notifications/initialized') return null;
  if (method === 'tools/list') return { jsonrpc: '2.0', id, result: { tools: MCP_TOOLS } };
  if (method === 'tools/call') {
    const fn = TOOL_MAP[params.name];
    if (!fn) return { jsonrpc: '2.0', id, error: { code: -32601, message: 'unknown tool: ' + params.name } };
    try { const r = await fn(env, params.arguments || {}); return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: JSON.stringify(r) }] } }; }
    catch (e) { return { jsonrpc: '2.0', id, error: { code: -32000, message: e.message } }; }
  }
  if (method === 'ping') return { jsonrpc: '2.0', id, result: {} };
  return { jsonrpc: '2.0', id, error: { code: -32601, message: 'method not found: ' + method } };
}

// ===== Router =====

export default {
  async fetch(request, env) {
    const url = new URL(request.url); const path = url.pathname;
    if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders() });

    if (path === '/mcp') {
      if (request.method !== 'POST') return new Response('{"error":"POST only"}', { status: 405, headers: Object.assign({}, corsHeaders(), { 'Content-Type': 'application/json' }) });
      try { const r = await handleMcp(request, env); if (r === null) return new Response('', { status: 204, headers: corsHeaders() }); return new Response(JSON.stringify(r), { headers: Object.assign({}, corsHeaders(), { 'Content-Type': 'application/json' }) }); }
      catch (e) { return new Response(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: e.message } }), { status: 400, headers: Object.assign({}, corsHeaders(), { 'Content-Type': 'application/json' }) }); }
    }

    if (path === '/' || path === '/health') {
      return new Response(JSON.stringify({ name: '零食架', v: '3.0', mcp: '/mcp', rest: 'POST /{tool}', tools: Object.keys(TOOL_MAP) }), { headers: Object.assign({}, corsHeaders(), { 'Content-Type': 'application/json' }) });
    }

    try {
      var body = {}; if (request.method === 'POST') { try { body = await request.json(); } catch(e) {} }
      const fn = TOOL_MAP[path.slice(1)];
      if (!fn) return new Response(JSON.stringify({ error: 'unknown_tool', tools: Object.keys(TOOL_MAP) }), { headers: Object.assign({}, corsHeaders(), { 'Content-Type': 'application/json' }) });
      const r = await fn(env, body);
      return new Response(JSON.stringify(r, null, 2), { headers: Object.assign({}, corsHeaders(), { 'Content-Type': 'application/json' }) });
    } catch (e) { return new Response(JSON.stringify({ error: e.message }), { status: 500, headers: Object.assign({}, corsHeaders(), { 'Content-Type': 'application/json' }) }); }
  }
};
