/**
 * content-card-linky-new — « Carte Enedis Linky New »
 *
 * Carte Lovelace pour l'export Home Assistant de MyElectricalData new (mode client).
 * Reprend l'esprit de content-card-linky (saniho, puis MyElectricalData),
 * réécrite pour les entités publiées par MyElectricalData new et pour le style de son interface.
 *
 * type: custom:content-card-linky-new
 * entity: sensor.linky_<pdl>_consumption
 *
 * Production et bilan des échanges avec le réseau (même fichier) :
 * type: custom:content-card-linky-new-production
 * entity: sensor.linky_<pdl>_production
 * mode: production | bilan            (bilan : consumption_entity requis)
 *
 * Mini-carte Tempo (même fichier) : type: custom:content-card-linky-new-tempo
 *
 * Gaz, compteur Gazpar de GRDF (même fichier) :
 * type: custom:content-card-linky-new-gazpar
 * entity: sensor.gazpar                (intégration home-assistant-gazpar, HACS)
 *
 * Bouteille de gaz (même fichier) : type: custom:content-card-linky-new-bouteille
 * installed: input_datetime.bouteille_gaz_installee_le   (mis à jour à chaque changement de bouteille)
 *
 * Pleins de carburant : la carte a déménagé dans Budget carburant (Marlboro62/budget-carburant) ;
 * custom:content-card-linky-new-pleins affiche un message qui l'indique.
 *
 * L'ancien type custom:content-card-linky-v2 reste reconnu (tableaux de bord existants).
 */

const CARD_VERSION = "0.20.1";
const LOGO_MAISON = "data:image/webp;base64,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";  // logo des cartes (maison, éclair, barres)

/* ---------------------------------------------------------------- données */

const MED = {
  /** "a,b,c" ou [a,b,c] -> tableau ; "-1" / -1 / "" -> null */
  list(value, kind = "num") {
    if (value === undefined || value === null) return [];
    const raw = Array.isArray(value) ? value : String(value).split(",");
    return raw.map((v) => {
      const s = String(v).trim();
      if (s === "" || s === "-1" || s === "null") return null;
      if (kind === "num") {
        const n = Number(s);
        return Number.isFinite(n) ? n : null;
      }
      if (kind === "bool") return s === "true";
      return s;
    });
  },

  /** "2026-10-05" -> date locale (new Date() la lirait en UTC) */
  date(value) {
    if (!value) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value).trim());
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  },

  num(value) {
    if (value === undefined || value === null || value === "") return null;
    const n = Number(value);
    return Number.isFinite(n) && n !== -1 ? n : null;
  },

  /** Construit la série des jours, du plus récent au plus ancien. */
  days(attr) {
    const dates = MED.list(attr.dailyweek, "str");
    const total = MED.list(attr.daily);
    const hc = MED.list(attr.dailyweek_HC);
    const hp = MED.list(attr.dailyweek_HP);
    const mp = MED.list(attr.dailyweek_MP);
    const mpTime = MED.list(attr.dailyweek_MP_time, "str");
    const mpOver = MED.list(attr.dailyweek_MP_over, "bool");
    const tempo = MED.list(attr.dailyweek_Tempo, "str");
    // Coût du jour calculé par MyElectricalData avec l'offre choisie sur le PDL (-1 : pas de prix HC/HP, ex. Tempo)
    const cost = MED.list(attr.dailyweek_cost);
    // et sa part heures creuses / heures pleines (-1 : prix inconnu)
    const costHc = MED.list(attr.dailyweek_costHC);
    const costHp = MED.list(attr.dailyweek_costHP);
    return dates.map((d, i) => {
      const h = hc[i] ?? null;
      const p = hp[i] ?? null;
      let t = total[i] ?? null;
      if (t === null && h !== null && p !== null) t = h + p;
      return {
        date: MED.date(d),
        total: t,
        hc: h,
        hp: p,
        mp: mp[i] ?? null,
        mpTime: MED.date(mpTime[i]),
        mpOver: mpOver[i] === true,
        tempo: tempo[i] ? tempo[i].toLowerCase() : null,
        offerCost: cost[i] ?? null,
        offerCostHc: costHc[i] ?? null,
        offerCostHp: costHp[i] ?? null,
      };
    });
  },

  /** Coût d'un jour à partir des prix Tempo publiés par MyElectricalData. */
  cost(day, prices) {
    if (!prices || day.hc === null || day.hp === null || !day.tempo) return null;
    const p = prices[day.tempo];
    const hc = (prices[day.hcTempo] || p)?.hc ?? null;
    if (!p || hc === null || p.hp === null) return null;
    return day.hc * hc + day.hp * p.hp;
  },

  /** Répartition HC/HP estimée d'un jour sans détail, d'après la part HP habituelle. */
  estimate(day, hpPct) {
    if (day.total === null || hpPct === null || hpPct < 0 || hpPct > 100) return null;
    const hp = (day.total * hpPct) / 100;
    return { hc: day.total - hp, hp };
  },

  /** Jours Tempo restants : quota - used (le champ remaining de MyElectricalData n'est pas fiable).
   *  Linky TIC (sensor.linky_tic_jours_*_restants) : attributs restants / utilises, {BLEU, BLANC, ROUGE}. */
  tempoLeft(info) {
    if (!info) return null;
    const out = {};
    for (const c of ["blue", "white", "red"]) {
      const d = info[`days_${c}_detail`];
      if (d && Number.isFinite(d.quota) && Number.isFinite(d.used)) {
        out[c] = { left: Math.max(0, d.quota - d.used), quota: d.quota };
        continue;
      }
      const fr = TEMPO_FR[c].toUpperCase();
      const left = Number(info.restants?.[fr]);
      const used = Number(info.utilises?.[fr]);
      if (info.restants && Number.isFinite(left) && Number.isFinite(used)) {
        out[c] = { left: Math.max(0, left), quota: left + used };
      }
    }
    return Object.keys(out).length ? out : null;
  },
};

/** Nom français des couleurs Tempo, tel que le publie Linky TIC (BLEU, BLANC, ROUGE ; prix sensor.linky_tic_prix_bleu_hc). */
const TEMPO_FR = { blue: "bleu", white: "blanc", red: "rouge" };
/** Blocs ouverts ou rabattus sur la carte, retenus par le navigateur. */
const FOLD_KEY = "content-card-linky-new:blocs";

/** Couleur Tempo d'un état, en anglais (MyElectricalData : WHITE) ou en français (Linky TIC : BLANC) -> blue | white | red. */
const tempoKey = (state) => {
  const s = String(state ?? "").trim().toLowerCase();
  if (s in TEMPO_FR) return s;
  return Object.keys(TEMPO_FR).find((k) => TEMPO_FR[k] === s) || null;
};

/** Le jour Tempo change à 6 h : entre minuit et 6 h, les sources qui suivent le compteur (Linky TIC, période HC / HP du
 *  ZLinky, intégration RTE Tempo) donnent encore la couleur de la veille. « Jusqu'à 6 h » et « Ensuite » remplacent alors
 *  « Aujourd'hui » et « Demain ». Les sources rangées par date (MyElectricalData) gardent leur libellé. */
const TEMPO_NIGHT_LABELS = { "Aujourd'hui": "Jusqu'à 6 h", "Demain": "Ensuite" };
const tempoNight = () => new Date().getHours() < 6;
const tempoLabel = (label, id, st) => (tempoNight() && st && (/linky_tic|couleur_actuelle|prochaine_couleur/.test(id || "")
  || String(st.attributes?.origine || "").startsWith("Linky TIC") || /^\s*(HC|HP)/i.test(String(st.state))) ? TEMPO_NIGHT_LABELS[label] || label : label);

/** Niveau EcoWatt (1 vert, 2 orange, 3 rouge) d'un état chiffré (MyElectricalData : 1) ou en texte
 *  (Linky TIC : « Pas d'alerte », « Système électrique tendu »…). null si inconnu. */
const ecoLevel = (state) => {
  const s = String(state ?? "").trim().toLowerCase();
  if (!s || ["unknown", "unavailable", "none"].includes(s)) return null;
  const n = Math.round(Number(s));
  if (Number.isFinite(n) && /^\d+(\.\d+)?$/.test(s)) return n >= 1 && n <= 3 ? n : null;
  if (/très tendu|tres tendu|coupure|rouge/.test(s)) return 3;
  if (/tendu|orange/.test(s)) return 2;
  if (/pas d.alerte|normal|vert/.test(s)) return 1;
  return null;
};

/* ------------------------------------------------------------- affichage */

const fmt = (n, digits = 1) =>
  n === null || n === undefined
    ? "—"
    : Number(n).toLocaleString("fr-FR", { minimumFractionDigits: digits, maximumFractionDigits: digits });

const euro = (n) =>
  n === null || n === undefined
    ? "—"
    : Number(n).toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

const TEMPO = {
  blue: { label: "Bleu", cls: "t-blue" },
  white: { label: "Blanc", cls: "t-white" },
  red: { label: "Rouge", cls: "t-red" },
};

/** Jour décalé de n jours, à minuit (sans dérive au changement d'heure). */
const shiftDay = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const sameDay = (a, b) => !!a && !!b && shiftDay(a, 0).getTime() === shiftDay(b, 0).getTime();
const shortDay = (d) => cap(d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" }));

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/** Couleur choisie (hc_color, hp_color) : "#1e88e5", [r, g, b], rgb()/hsl(), var(--x) ou nom CSS.
 *  null si absente ou invalide (la couleur par défaut s'applique). */
const cssColor = (value) => {
  if (Array.isArray(value)) {
    const n = value.map(Number);
    return n.length === 3 && n.every(Number.isFinite) ? `rgb(${n.map((v) => Math.max(0, Math.min(255, Math.round(v)))).join(", ")})` : null;
  }
  if (typeof value !== "string") return null;
  const v = value.trim();
  if (/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(v)) return v;
  if (/^(rgba?|hsla?)\([\d\s.,%/]+\)$/i.test(v) || /^var\(--[\w-]+\)$/.test(v) || /^[a-z]{3,20}$/i.test(v)) return v;
  return null;
};

/** Prix du kWh saisis dans la carte (hc_price + hp_price, ou base_price), en €/kWh ; null si non renseignés. */
const positivePrice = (v) => {
  const x = Number(typeof v === "string" ? v.replace(",", ".") : v);
  return Number.isFinite(x) && x > 0 ? x : null;
};
const manualPrices = (c) => {
  const n = positivePrice;
  const hc = n(c.hc_price), hp = n(c.hp_price), base = n(c.base_price);
  if (hc !== null && hp !== null) return { hc, hp, base };
  return base !== null ? { hc: null, hp: null, base } : null;
};
/** Coût d'un jour avec les prix saisis : HC et HP si connus, sinon prix Base sur le total. */
const manualCost = (d, p) => {
  if (p.hc !== null && d.hc !== null && d.hp !== null) return d.hc * p.hc + d.hp * p.hp;
  if (p.base !== null && d.total !== null) return d.total * p.base;
  return null;
};

/** Couleurs Tempo pour lesquelles on peut choisir des couleurs HC / HP propres (hc_blue_color … hp_red_color). */
const TEMPO_KEYS = ["blue", "white", "red"];
const hasTempoColors = (c) => TEMPO_KEYS.some((t) => cssColor(c[`hc_${t}_color`]) || cssColor(c[`hp_${t}_color`]));

/** Style à poser sur ha-card pour les couleurs HC / HP personnalisées (générales, puis par couleur Tempo).
 *  Le texte du détail mélange la couleur choisie avec celle du texte de la carte : même teinte,
 *  mais lisible même si la couleur est foncée. */
const hcHpStyle = (c) => {
  const vars = [];
  for (const t of ["", ...TEMPO_KEYS]) {
    for (const k of ["hc", "hp"]) {
      const col = cssColor(c[t ? `${k}_${t}_color` : `${k}_color`]);
      const v = t ? `--med-${k}-${t}` : `--med-${k}`;
      if (col) vars.push(`${v}: ${col}; ${v}-text: color-mix(in srgb, ${col} 65%, var(--med-text));`);
    }
  }
  const base = cssColor(c.base_color);
  if (base) vars.push(`--med-base: ${base};`);
  // Taille de la police : facteur appliqué à toutes les tailles en rem de la carte (100 % = taille d'origine)
  const fs = Number(c.font_size);
  if (Number.isFinite(fs) && fs >= 50 && fs <= 200 && fs !== 100) vars.push(`--fs: ${fs / 100};`);
  return vars.length ? ` style="${esc(vars.join(" "))}"` : "";
};

/** Conversions pour la roue de couleurs de l'éditeur (teinte 0-360, saturation et luminosité 0-1). */
const hsvToHex = (h, sat, val) => {
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return Math.round(255 * (val - val * sat * Math.max(0, Math.min(k, 4 - k, 1))));
  };
  return "#" + [f(5), f(3), f(1)].map((x) => x.toString(16).padStart(2, "0")).join("");
};
const hexToHsv = (hex) => {
  let m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!m && /^#?([0-9a-f]{3})$/i.test(hex || "")) m = [0, hex.replace("#", "").split("").map((x) => x + x).join("")];
  if (!m) return null;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s: max ? d / max : 0, v: max };
};
/** "#1e88e5", [r, g, b] ou "rgb(...)" -> "#rrggbb" (pour la roue), sinon null */
const toHex = (value) => {
  const col = cssColor(value);
  if (!col) return null;
  if (/^#[0-9a-f]{6}$/i.test(col)) return col.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(col)) return ("#" + col.slice(1).split("").map((x) => x + x).join("")).toLowerCase();
  const m = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(col);
  return m ? "#" + m.slice(1, 4).map((x) => Math.min(255, Number(x)).toString(16).padStart(2, "0")).join("") : null;
};

/** Le capteur des jours Tempo restants porte l'un de ces noms selon l'installation :
 *  celui de la configuration d'abord, puis les noms connus (MyElectricalData, puis l'app Linky TIC). */
const TEMPO_INFO_IDS = (configured) =>
  [...new Set([configured, "sensor.edf_tempo_info", "sensor.edf_tempo_tempo_info", "sensor.myelectricaldata_tempo_info",
    "sensor.linky_tic_jours_bleus_restants"].filter(Boolean))];

/** Noms possibles des entités de l'export Home Assistant : Home Assistant les nomme d'après l'appareil
 *  (sensor.rte_tempo_today) ou, depuis 2025.10, d'après l'identifiant suggéré (sensor.myelectricaldata_tempo_today).
 *  En dernier, les entités de l'app Linky TIC (couleurs en français, EcoWatt en texte avec les jours en attribut). */
const ENTITY_ALIASES = {
  tempo_today: ["sensor.rte_tempo_today", "sensor.myelectricaldata_tempo_today", "sensor.linky_tic_couleur_tempo_aujourd_hui"],
  tempo_tomorrow: ["sensor.rte_tempo_tomorrow", "sensor.myelectricaldata_tempo_tomorrow", "sensor.linky_tic_couleur_tempo_demain"],
  ecowatt: ["sensor.rte_ecowatt_j0", "sensor.myelectricaldata_ecowatt_j0", "sensor.linky_tic_ecowatt_aujourd_hui"],
  ecowatt_j1: ["sensor.rte_ecowatt_j1", "sensor.myelectricaldata_ecowatt_j1"],
  ecowatt_j2: ["sensor.rte_ecowatt_j2", "sensor.myelectricaldata_ecowatt_j2"],
  today: ["sensor.linky_tic_consommation_aujourd_hui"],
  power_now: ["sensor.linky_tic_puissance_apparente"],
};
const PRICE_PREFIXES = ["sensor.edf_tempo_price_", "sensor.myelectricaldata_tempo_price_", "sensor.linky_tic_prix_"];

/** Capteur de prix Tempo d'une couleur et d'une période : <préfixe>blue_hc (MyElectricalData)
 *  ou <préfixe>bleu_hc (Linky TIC), le premier qui existe. */
const priceId = (states, prefix, col, h) => {
  const en = `${prefix}${col}_${h}`;
  if (!prefix || states?.[en]) return en;
  const fr = `${prefix}${TEMPO_FR[col]}_${h}`;
  return states?.[fr] ? fr : en;
};

/** Remplace une entité introuvable par son autre nom, s'il existe. L'éditeur visuel enregistre aussi les valeurs
 *  par défaut : seule l'existence de l'entité compte, une entité choisie qui existe n'est jamais remplacée. */
const withAliases = (config, hass) => {
  const states = hass?.states || {};
  const out = { ...config };
  if ("today" in out) {
    // Journée en cours : le capteur d'historique (il s'arrête à hier) choisi par erreur est ignoré ; sans choix valable,
    // celui que Linky TIC indique pour ce compteur, avant le nom commun de l'export MQTT
    const chosen = states[out.today], hint = states[out.entity]?.attributes?.today_entity;
    if (out.today === out.entity || chosen?.attributes?.daily !== undefined) out.today = "";
    if (!states[out.today] && states[hint]) out.today = hint;
  }
  for (const [key, ids] of Object.entries(ENTITY_ALIASES)) {
    if (key in out && !states[out[key]]) out[key] = ids.find((id) => states[id]) || out[key];
  }
  // EcoWatt J+1 / J+2 introuvables : même nom que le capteur du jour, _j0 remplacé par _j1 / _j2
  for (const n of [1, 2]) {
    const key = `ecowatt_j${n}`;
    const guess = typeof out.ecowatt === "string" && /_j0$/.test(out.ecowatt) ? out.ecowatt.replace(/_j0$/, `_j${n}`) : null;
    if (key in out && !states[out[key]] && guess && states[guess]) out[key] = guess;
  }
  if ("price_prefix" in out && !states[priceId(states, out.price_prefix, "blue", "hc")]) {
    out.price_prefix = PRICE_PREFIXES.find((p) => states[priceId(states, p, "blue", "hc")]) || out.price_prefix;
  }
  return out;
};

/** Classe de thème de la carte :
 *  v2   : style MyElectricalData, toujours bleu nuit ;
 *  auto : style MyElectricalData, bleu nuit si Home Assistant est en mode sombre, clair sinon ;
 *  ha   : couleurs du thème Home Assistant (clair ou sombre). */
const themeClass = (theme, hass) => {
  const light = hass?.themes?.darkMode === false;
  if (theme === "ha") return `th-ha${light ? " light" : ""}`;
  if (theme === "auto") return `th-v2${light ? " light" : ""}`;
  return "th-v2";
};

const DEFAULTS = {
  title: "Linky",
  days: 14,
  subscribed_power: null,
  tempo_today: "sensor.rte_tempo_today",
  tempo_tomorrow: "sensor.rte_tempo_tomorrow",
  tempo_info: "sensor.edf_tempo_info",
  price_prefix: "sensor.edf_tempo_price_",
  ecowatt: "sensor.rte_ecowatt_j0",
  // vides par défaut : la carte trouve le capteur toute seule (withAliases), l'éditeur n'affiche pas
  // d'« entité inconnue » et la croix du champ le vide vraiment
  ecowatt_j1: "",
  ecowatt_j2: "",
  // journée en cours (app Linky TIC) : vide, trouvée seule
  today: "",
  show_today: true,
  // puissance instantanée : vide, trouvée seule (export MQTT de Linky TIC), ou n'importe quel capteur en VA ou en W
  power_now: "",
  show_power_now: true,
  // blocs rabattables d'un clic (foldable), ouverts ou non au départ (<bloc>_open) ; le choix fait sur la carte
  // est retenu par le navigateur tant que le réglage ne change pas
  foldable: false,
  tiles_open: true,
  chart_open: true,
  power_open: true,
  ecowatt_open: true,
  show_ecowatt_days: true,
  show_ecowatt_hours: true,
  show_cost: true,
  show_hc_hp_cost: true,
  theme: "v2",
  show_pdl: true,
  show_tempo: true,
  show_ecowatt: true,
  show_week: false,
  show_power: true,
  tiles_horizontal: false,
  font_size: 100,
};

/** Couleurs HC / HP réglables (éditeur visuel : roue de couleurs) */
const HC_HP_COLORS = [
  { key: "hc_color", label: "Couleur des heures creuses (HC)", def: "#4a7bd8" },
  { key: "hp_color", label: "Couleur des heures pleines (HP)", def: "#d27333" },
  { key: "base_color", label: "Couleur des barres en Base (sans HC/HP)", def: "#4a7bd8" },
  // Couleurs selon la couleur Tempo du jour : sans réglage, celles des heures creuses / pleines ci-dessus
  ...["blue", "white", "red"].flatMap((t) =>
    ["hc", "hp"].map((k) => ({
      key: `${k}_${t}_color`,
      label: `${k.toUpperCase()} · jour ${{ blue: "Bleu", white: "Blanc", red: "Rouge" }[t]}`,
      group: "tempo",
      fallback: `${k}_color`,
    })),
  ),
];

class ContentCardLinkyNew extends HTMLElement {
  static getConfigElement() {
    return document.createElement("content-card-linky-new-editor");
  }

  static getStubConfig(hass) {
    const e = Object.keys(hass?.states || {}).find((id) => /^sensor\.linky_\d+_consumption$/.test(id));
    return { entity: e || "sensor.linky_<pdl>_consumption" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("Indiquez l'entité de consommation (sensor.linky_<pdl>_consumption).");
    this._config = { ...DEFAULTS, ...config, days: Number(config.days || DEFAULTS.days) };
    this._baseConfig = this._config;
    this._selected = 0;
    this._sig = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (ev) => {
        // bloc rabattable : ouvert / rabattu, retenu par le navigateur
        const fold = ev.target.closest("[data-fold]");
        if (fold) {
          const k = fold.dataset.fold;
          this._folds = { ...this._folds, [k]: { open: !this._isOpen(k), cfg: this._config[`${k}_open`] !== false } };
          try { localStorage.setItem(FOLD_KEY, JSON.stringify(this._folds)); } catch (e) { /* stockage indisponible */ }
          this._render(true);
          return;
        }
        // navigation jour par jour dans l'en-tête : ‹ jour plus ancien, › jour plus récent, « Hier » pour revenir
        const nav = ev.target.closest("[data-nav]");
        if (nav) {
          if (nav.disabled) return;
          // -1 : journée en cours (app Linky TIC), 0 : hier, 1 : avant-hier…
          const max = Math.max(0, (this._all?.length || 1) - 1), n = nav.dataset.nav, newest = this._live ? -1 : 0;
          this._selected = n === "prev" ? Math.min(max, this._selected + 1) : n === "next" ? Math.max(newest, this._selected - 1) : newest;
          // revenu au jour le plus récent : la carte le suit (passage d'aujourd'hui à hier à minuit)
          this._pin = this._selected === newest;
          this._render(true);
          return;
        }
        const t = ev.target.closest("[data-i]");
        if (!t) return;
        this._selected = Number(t.dataset.i);
        this._pin = false;
        this._render(true);
      });
    }
    this._render(true);
  }

  set hass(hass) {
    this._hass = hass;
    if (this._baseConfig) this._config = withAliases(this._baseConfig, hass);
    this._render(false);
  }

  getCardSize() {
    return 7;
  }

  /** Bloc ouvert : choix fait sur la carte (retenu par le navigateur) tant que le réglage <bloc>_open n'a pas
   *  changé depuis, sinon ce réglage. Toujours ouvert sans foldable. */
  _isOpen(key) {
    if (!this._config.foldable) return true;
    if (this._folds === undefined) {
      try { this._folds = JSON.parse(localStorage.getItem(FOLD_KEY) || "{}") || {}; } catch (e) { this._folds = {}; }
    }
    const cfg = this._config[`${key}_open`] !== false;
    const saved = this._folds[key];
    if (saved && typeof saved === "object" && saved.cfg === cfg) return !!saved.open;
    return cfg;
  }

  /** Bloc rabattable (foldable) : bandeau cliquable, avec un résumé quand il est rabattu. Sans foldable, ou bloc
   *  vide (rien à afficher), le bloc est rendu tel quel. */
  _fold(key, title, summary, html) {
    if (!this._config.foldable || !html) return html;
    const open = this._isOpen(key);
    return `<div class="fold${open ? " open" : ""}"><button class="fold-h" data-fold="${key}" aria-expanded="${open}">
        <span class="fold-c" aria-hidden="true">›</span><span>${esc(title)}</span>${open || !summary ? "" : `<em>${summary}</em>`}
      </button></div>${open ? html : ""}`;
  }

  /** Journée en cours, relevée en direct par l'app Linky TIC (capteur today : sensor.tic_linky_<pdl>_today, ou
   *  sensor.linky_tic_consommation_aujourd_hui par MQTT). null sans ce capteur, avec show_today: false, si le jour est
   *  déjà dans l'historique, ou si le capteur n'a pas encore été mis à jour aujourd'hui. */
  _liveDay(all, prices) {
    const c = this._config;
    if (c.show_today === false) return null;
    const st = this._state(c.today);
    const total = MED.num(st?.state);
    if (total === null) return null;
    const at = st.attributes || {};
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const date = MED.date(at.jour) || today;
    if (date < today) return null;
    if (all[0]?.date && date <= all[0].date) return null;
    const hc = MED.num(at.hc_kwh), hp = MED.num(at.hp_kwh);
    const tempo = tempoKey(at.couleur) || tempoKey(this._state(c.tempo_today)?.state);
    const pmax = MED.num(at.pmax_va);
    // La couleur Tempo change à 6 h : les heures creuses de 0 h à 6 h sont encore celles de la veille (après 22 h, celles
    // du jour s'y ajoutent, sans détail publié : la couleur de la veille reste la plus présente)
    const eve = sameDay(all[0]?.date, shiftDay(date, -1)) ? all[0].tempo : null;
    const hcTempo = tempo && TEMPO[eve] ? eve : tempo;
    const p = tempo && prices?.[tempo];
    const pHc = hcTempo ? prices?.[hcTempo]?.hc ?? null : null;
    const split = hc !== null && hp !== null && p && pHc !== null && p.hp !== null;
    return {
      date, total, hc, hp, tempo, hcTempo,
      mp: pmax !== null ? pmax / 1000 : null,
      mpTime: MED.date(at.pmax_heure),
      mpOver: false,
      offerCost: MED.num(at.cout),
      offerCostHc: MED.num(at.cout_hc) ?? (split ? hc * pHc : null),
      offerCostHp: MED.num(at.cout_hp) ?? (split ? hp * p.hp : null),
      live: true,
      updated: st.last_updated ? new Date(st.last_updated) : null,
    };
  }

  _state(id) {
    return id ? this._hass?.states?.[id] : undefined;
  }

  /** Puissance instantanée (power_now), dans l'unité du capteur. Le pourcentage de la puissance souscrite n'est
   *  donné que pour un capteur en VA ou kVA : des W ne se comparent pas à des kVA. "" sans valeur valable. */
  _nowHtml() {
    const c = this._config;
    if (c.show_power_now === false) return "";
    const st = this._state(c.power_now);
    const v = st && String(st.state).trim() !== "" ? Number(st.state) : NaN;
    if (!Number.isFinite(v)) return "";
    const unit = st.attributes?.unit_of_measurement || "VA";
    const kva = unit === "VA" ? v / 1000 : unit === "kVA" ? v : null;
    // puissance souscrite : celle de la carte, sinon celle de Linky TIC si la puissance vient aussi de lui
    const sub = MED.num(c.subscribed_power)
      ?? (/^sensor\.linky_tic_/.test(c.power_now) ? MED.num(this._state("sensor.linky_tic_puissance_souscrite")?.state) : null);
    const pct = kva !== null && sub > 0 ? (kva / sub) * 100 : null;
    return `<span class="now-d" aria-hidden="true"></span>En ce moment : <b>${fmt(v, /^k/.test(unit) ? 2 : 0)} ${esc(unit)}</b>${
      pct !== null ? `<span class="now-p${pct >= 90 ? " high" : ""}" title="Part de la puissance souscrite (${fmt(sub, 0)} kVA)">${fmt(pct, 0)} % de ${fmt(sub, 0)} kVA</span>` : ""}`;
  }

  /** Ce capteur change toutes les quelques secondes : seule sa ligne est mise à jour, pas toute la carte. */
  _paintNow() {
    const el = this.shadowRoot.querySelector("[data-now]");
    if (!el) return;
    const html = this._nowHtml();
    if (html === this._nowLast) return;
    this._nowLast = html;
    el.innerHTML = html;
  }

  /** Ne redessine que si une entité utilisée a changé (power_now à part : voir _paintNow). */
  _signature() {
    const c = this._config;
    const ids = [c.entity, c.today, c.tempo_today, c.tempo_tomorrow, c.ecowatt, c.ecowatt_j1, c.ecowatt_j2, ...TEMPO_INFO_IDS(c.tempo_info)];
    for (const col of ["blue", "white", "red"]) for (const h of ["hc", "hp"]) ids.push(priceId(this._hass?.states, c.price_prefix, col, h));
    return `${tempoNight()}|${c.theme}|${this._hass?.themes?.darkMode}|` + ids.map((id) => this._state(id)?.last_updated || "-").join("|");
  }

  _prices() {
    const c = this._config;
    const out = {};
    let any = false;
    for (const col of ["blue", "white", "red"]) {
      out[col] = {};
      for (const h of ["hc", "hp"]) {
        const v = MED.num(this._state(priceId(this._hass?.states, c.price_prefix, col, h))?.state);
        out[col][h] = v;
        if (v !== null) any = true;
      }
    }
    return any ? out : null;
  }

  _render(force) {
    if (!this._config || !this._hass || !this.shadowRoot) return;
    const sig = this._signature();
    if (!force && sig === this._sig) {
      this._paintNow();
      return;
    }
    this._sig = sig;

    const c = this._config;
    const mode = themeClass(c.theme, this._hass);
    const main = this._state(c.entity);
    if (!main) {
      this.shadowRoot.innerHTML = `${STYLE}<ha-card class="${mode}"><div class="empty">
        <strong>Entité introuvable : ${esc(c.entity)}</strong>
        <span>Activez l'export Home Assistant dans l'interface MyElectricalData, puis choisissez le capteur
        <code>sensor.linky_&lt;pdl&gt;_consumption</code> dans la configuration de la carte.</span></div></ha-card>`;
      return;
    }

    const a = main.attributes || {};
    const all = MED.days(a);
    // Sans Tempo (show_tempo: false), les prix Tempo ne servent pas au calcul du coût
    const prices = c.show_cost && c.show_tempo !== false ? this._prices() : null;
    const hpPct = MED.num(a.peak_offpeak_percent);
    // journée en cours (app Linky TIC) : hors des tuiles et du graphique, seulement dans l'en-tête du jour
    const live = this._liveDay(all, prices);
    const priced = live ? [live, ...all] : all;
    // Source du coût, par priorité :
    // 1. prix saisis dans la carte (contrat dont les prix ne sont pas dans MyElectricalData) ;
    // 2. offre avec prix HC/HP (Base, HC/HP, Zen Fixe…) : coûts de MyElectricalData, au prix de cette offre ;
    // 3. sinon (Tempo) : calcul de la carte avec les prix Tempo du jour.
    const manual = c.show_cost ? manualPrices(c) : null;
    const offerPriced = !manual && c.show_cost && all.some((d) => d.offerCost !== null);
    // Contrat Base : aucun jour avec un détail HC/HP. Les barres prennent base_color au lieu du gris
    // des jours en attente, et rien n'annonce un détail HC/HP qui ne viendra jamais.
    const base = all.some((d) => d.total !== null) && !all.some((d) => d.hc !== null && d.hp !== null);
    this._base = base;
    priced.forEach((d) => {
      d.est = !base && (d.hc === null || d.hp === null) ? MED.estimate(d, hpPct) : null;
      // coût des heures creuses et des heures pleines (seulement avec le détail HC/HP publié, pas estimé)
      d.costHc = null;
      d.costHp = null;
      const split = d.hc !== null && d.hp !== null;
      if (manual) {
        d.cost = manualCost(d, manual);
        d.costEst = d.cost === null && d.est ? manualCost({ ...d, ...d.est }, manual) : null;
        if (split && manual.hc !== null) { d.costHc = d.hc * manual.hc; d.costHp = d.hp * manual.hp; }
        return;
      }
      d.cost = offerPriced ? d.offerCost : MED.cost(d, prices);
      d.costEst = !offerPriced && d.cost === null && d.est ? MED.cost({ ...d, ...d.est }, prices) : null;
      if (split && offerPriced) {
        d.costHc = d.offerCostHc;
        d.costHp = d.offerCostHp;
      } else if (split && !offerPriced && d.cost !== null && prices?.[d.tempo]) {
        d.costHc = d.hc * (prices[d.hcTempo] || prices[d.tempo]).hc;
        d.costHp = d.hp * prices[d.tempo].hp;
      }
      // les deux parts ou aucune : une seule donnerait un détail trompeur
      if (d.costHc === null || d.costHp === null) { d.costHc = null; d.costHp = null; }
    });
    this._offerPriced = offerPriced;
    this._manualPriced = !!manual;
    // Abonnement mensuel saisi : ajouté à chaque jour, au prorata des jours du mois (18,36 € en octobre : 0,59 €/jour)
    const sub = c.show_cost ? positivePrice(c.subscription_price) : null;
    this._subscription = sub;
    if (sub !== null) {
      priced.forEach((d) => {
        if (!d.date) return;
        d.sub = sub / new Date(d.date.getFullYear(), d.date.getMonth() + 1, 0).getDate();
        if (d.cost !== null) d.cost += d.sub;
        if (d.costEst !== null) d.costEst += d.sub;
      });
    }

    const shown = all.slice(0, Math.max(1, Math.min(c.days, all.length)));
    // le jour choisi peut être plus ancien que le graphique : la navigation parcourt tout l'historique disponible
    this._all = all;
    this._live = live;
    if (this._pin !== false) this._selected = live ? -1 : 0;
    if (this._selected >= all.length || (this._selected < 0 && !live)) this._selected = 0;
    const sel = this._selected;

    const pdl = (c.entity.match(/linky_(\d+)_/) || [])[1];

    this.shadowRoot.innerHTML = `${STYLE}<ha-card class="${mode}"${hcHpStyle(c)}>
      ${this._header(pdl)}
      ${this._hero(sel < 0 ? live : all[sel], a, prices, sel < 0 ? all[0] : all[sel + 1])}
      ${this._fold("tiles", "Semaine, mois, année", this._tilesSummary(a), this._tiles(a, all))}
      ${this._fold("chart", `${shown.length} derniers jours`, this._chartSummary(shown),
        this._chart(shown) + (this._selected > 0 ? this._detail(all[this._selected]) : ""))}
      ${c.show_power !== false ? this._fold("power", "Puissance maximale", this._powerSummary(shown), this._power(shown)) : ""}
      ${this._fold("ecowatt", "EcoWatt", this._ecoSummary(), this._ecowatt())}
      ${this._footer(all, prices, hpPct)}
    </ha-card>`;
  }

  /* ---------------------------------------------------------- en-tête */

  _pill(entity, label) {
    const st = this._state(entity);
    const t = TEMPO[st ? tempoKey(st.state) : ""];
    return `<div class="pill ${t ? t.cls : "t-none"}" title="${esc(entity)}">
      <span class="dot"></span><span class="pill-l">${tempoLabel(label, entity, st)}</span>
      <span class="pill-v">${t ? t.label : "Non publié"}</span></div>`;
  }

  _header(pdl) {
    const c = this._config;
    const showTempo = c.show_tempo !== false;
    const info = TEMPO_INFO_IDS(c.tempo_info).map((id) => this._state(id)).find(Boolean);
    const left = showTempo ? MED.tempoLeft(info?.attributes) : null;
    const quotas = left
      ? `<div class="quotas">${["blue", "white", "red"]
          .filter((k) => left[k])
          .map((k) => `<span class="quota ${TEMPO[k].cls}"><span class="dot"></span>${left[k].left}<small>/${left[k].quota}</small></span>`)
          .join("")}<span class="quota-l">jours restants</span></div>`
      : "";
    return `<header>
      <div class="brand">
        <svg viewBox="0 0 32 32" aria-hidden="true"><image href="${LOGO_MAISON}" width="32" height="32"/></svg>
        <div><div class="title">${esc(c.title)}</div>${pdl && c.show_pdl !== false ? `<div class="sub">PDL ${pdl}</div>` : ""}</div>
      </div>
      ${showTempo ? `<div class="tempo">${this._pill(c.tempo_today, "Aujourd'hui")}${this._pill(c.tempo_tomorrow, "Demain")}</div>` : ""}
    </header>${quotas}`;
  }

  /* ------------------------------------------------------------- hier */

  _hero(day, a, prices, prev) {
    if (!day) return "";
    // hier : valeurs de MyElectricalData ; jour plus ancien : écart calculé avec sa veille ;
    // journée en cours (Linky TIC) : pas d'écart, une journée commencée ne se compare pas à une journée entière
    const isLive = !!day.live;
    const latest = this._selected === 0;
    const newest = this._selected === (this._live ? -1 : 0);
    const total = latest ? MED.num(a.yesterday) ?? day.total : day.total;
    // le jour précédent connu n'est pas toujours la veille : Enedis ou Linky TIC peuvent avoir un jour de retard
    const isEve = !prev?.date || !day.date || sameDay(prev.date, shiftDay(day.date, -1));
    const lastIsYesterday = !this._all?.[0]?.date || sameDay(this._all[0].date, shiftDay(new Date(), -1));
    const evo = isLive ? null : latest ? MED.num(a.yesterday_evolution)
      : isEve && day.total !== null && prev?.total > 0 ? ((day.total - prev.total) / prev.total) * 100 : null;
    const upd = isLive && day.updated ? day.updated.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "";
    const split = day.hc !== null && day.hp !== null && day.hc + day.hp > 0;
    const hcPct = split ? (day.hc / (day.hc + day.hp)) * 100 : 0;
    const when = day.date ? day.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) : "Hier";
    // couleur Tempo de chaque part : celle des heures creuses peut être celle de la veille (journée en cours)
    const hcTempo = TEMPO[day.hcTempo] ? day.hcTempo : day.tempo;
    const tb = (t) => (TEMPO[t] ? ` tb-${t}` : "");
    const hcTitle = TEMPO[hcTempo] && hcTempo !== day.tempo ? ` title="Heures creuses de 0 h à 6 h : encore en jour ${TEMPO[hcTempo].label}"` : "";
    return `<section class="hero">
      <div>
        <div class="day-nav">
          <button class="nav-btn" data-nav="prev" title="Jour précédent" aria-label="Jour précédent"${this._selected >= (this._all?.length || 1) - 1 ? " disabled" : ""}>‹</button>
          <span class="hero-l" title="${esc(cap(when) + (upd ? `, en direct (mis à jour à ${upd})` : ""))}">${esc(isLive ? `${cap(day.date.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" }))} · en cours` : cap(latest ? when : day.date ? day.date.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" }) : when))}</span>
          <button class="nav-btn" data-nav="next" title="Jour suivant" aria-label="Jour suivant"${newest ? " disabled" : ""}>›</button>
          ${newest ? "" : `<button class="nav-btn nav-last" data-nav="last">${this._live ? "Aujourd'hui" : lastIsYesterday ? "Hier" : "Dernier jour"}</button>`}
        </div>
        <div class="hero-v">${fmt(total, 2)}<span>kWh</span></div>
        ${evo !== null ? `<div class="evo ${evo > 0 ? "up" : "down"}">${evo > 0 ? "+" : ""}${fmt(evo, 1)} % par rapport à la veille</div>` : ""}
        ${!latest && prev && prev.total !== null ? `<div class="hero-p">${!isEve ? esc(shortDay(prev.date)) : isLive ? "Hier" : "Veille"} : ${fmt(prev.total, 2)} kWh${prev.cost !== null && prev.cost !== undefined ? ` · ${euro(prev.cost)}` : ""}</div>` : ""}
      </div>
      <div class="hero-r">
        ${
          !this._config.show_cost
            ? ""
            : day.cost !== null
            ? `<div class="cost">${euro(day.cost)}</div><div class="cost-l">${isLive ? "coût depuis minuit" : "coût de la journée"}${day.sub ? `, dont abonnement ${euro(day.sub)}` : ""}</div>`
            : day.costEst !== null
              ? `<div class="cost est">≈ ${euro(day.costEst)}</div><div class="cost-l">coût estimé, en attendant le détail HC/HP</div>`
              : `<div class="cost none">—</div><div class="cost-l">${this._base ? "coût indisponible pour ce jour" : this._manualPriced || this._offerPriced || (prices && (day.hc === null || day.hp === null)) ? "coût disponible avec le détail HC/HP" : !prices ? "prix Tempo introuvables" : "couleur Tempo du jour inconnue"}</div>`
        }
        ${day.mp !== null ? `<div class="hero-p">Pic ${fmt(day.mp, 2)} kVA${day.mpTime ? ` à ${day.mpTime.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}` : ""}</div>` : ""}
      </div>
      ${newest ? `<div class="now" data-now>${(this._nowLast = this._nowHtml())}</div>` : ""}
      ${
        split
          ? `<div class="split"><div class="bar"><i class="hc${tb(hcTempo)}" style="width:${hcPct}%"></i><i class="hp${tb(day.tempo)}" style="width:${100 - hcPct}%"></i></div>
             <div class="split-l"><span class="k-hc${tb(hcTempo)}"${hcTitle}>Heures creuses ${fmt(day.hc, 2)} kWh${this._hcHpCost(day, "hc")}</span><span class="k-hp${tb(day.tempo)}">Heures pleines ${fmt(day.hp, 2)} kWh${this._hcHpCost(day, "hp")}</span></div></div>`
          : this._base ? "" : `<div class="split wait">Détail heures creuses / heures pleines pas encore publié par Enedis</div>`
      }
    </section>`;
  }

  /* ------------------------------------------------------------ tuiles */

  _tile(label, value, unit, evo, note, evoSuffix = "") {
    const e = MED.num(evo);
    return `<div class="tile">
      <div class="tile-l">${cap(label)}</div>
      <div class="tile-v">${value}<span>${unit}</span></div>
      ${e !== null ? `<div class="evo ${e > 0 ? "up" : "down"}">${e > 0 ? "+" : ""}${fmt(e, 1)} %${evoSuffix}</div>` : ""}
      ${note ? `<div class="tile-n">${note}</div>` : ""}
    </div>`;
  }

  /** Semaine en cours (lundi à hier) comparée à la même période de la semaine dernière. */
  _weekTiles(a, all) {
    const DAY = 86400000;
    const dayOf = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const today = dayOf(new Date());
    const monday = shiftDay(today, -((today.getDay() + 6) % 7));
    const prevMonday = shiftDay(monday, -7);
    const short = (d) => d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
    const cw = MED.num(a.current_week);
    const lw = MED.num(a.last_week);
    // Jours de la semaine en cours déjà publiés (données à J-1)
    const inRange = (from, to) => all.filter((d) => d.date && d.total !== null && dayOf(d.date) >= from && dayOf(d.date) <= to);
    const done = inRange(monday, today);
    let cwNote = "";
    let cwEvo = null;
    if (!done.length) {
      cwNote = "Pas encore de données (J-1)";
    } else {
      const lastDone = dayOf(done.reduce((m, d) => (d.date > m ? d.date : m), done[0].date));
      const span = Math.round((lastDone - monday) / DAY);
      const same = inRange(prevMonday, shiftDay(prevMonday, span));
      if (same.length === span + 1) {
        const ref = same.reduce((t, d) => t + d.total, 0);
        if (cw !== null && ref > 0) cwEvo = ((cw - ref) / ref) * 100;
        cwNote = `Semaine dernière à date : ${fmt(ref, 0)} kWh`;
      }
    }
    const sunday = shiftDay(monday, -1);
    // jour pas encore publié : le total ne porte pas sur 7 jours (seulement si l'historique remonte assez loin pour le savoir)
    const known = inRange(prevMonday, sunday).length;
    const partial = known > 0 && known < 7 && all.some((d) => d.date && dayOf(d.date) <= prevMonday);
    return `${this._tile("Semaine en cours", done.length ? fmt(cw, 0) : "—", "kWh", cwEvo, cwNote, cwEvo !== null ? " à date" : "")}
      ${this._tile("Semaine dernière", fmt(lw, 0), "kWh", null, `Du ${short(prevMonday)} au ${short(sunday)}${partial ? `<br>Incomplète : ${known} jours sur 7` : ""}`)}`;
  }

  /* ------------------------------------------------- résumés des blocs rabattus */

  _tilesSummary(a) {
    const cm = MED.num(a.current_month);
    return cm !== null ? `${fmt(cm, 0)} kWh ce mois` : "";
  }

  _chartSummary(days) {
    const known = days.filter((d) => d.total !== null);
    return known.length ? `${fmt(known.reduce((s, d) => s + d.total, 0), 0)} kWh` : "";
  }

  _powerSummary(days) {
    const mp = days.map((d) => d.mp).filter((v) => v !== null);
    return mp.length ? `${fmt(Math.max(...mp), 2)} kVA` : "";
  }

  _ecoSummary() {
    const st = this._ecoDays()[0]?.st;
    return { 1: "Pas d'alerte", 2: "Système tendu", 3: "Système très tendu" }[ecoLevel(st?.state)] || "";
  }

  _tiles(a, all) {
    const now = new Date();
    const month = (offset, year = 0) =>
      new Date(now.getFullYear() + year, now.getMonth() + offset, 1).toLocaleDateString("fr-FR", { month: "long", year: year ? "numeric" : undefined });
    const cm = MED.num(a.current_month);
    const cmLy = MED.num(a.current_month_last_year);
    const lm = MED.num(a.last_month);
    const lmLy = MED.num(a.last_month_last_year);
    const cy = MED.num(a.current_year);
    const cyLy = MED.num(a.current_year_last_year);
    const hp = MED.num(a.peak_offpeak_percent);
    // Projection fin de mois : comparer 5 jours à un mois complet n'a pas de sens.
    const last = all.find((d) => d.total !== null && d.date);
    let proj = null;
    if (cm !== null && last && last.date.getMonth() === now.getMonth() && last.date.getFullYear() === now.getFullYear()) {
      const done = last.date.getDate();
      const len = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      if (done >= 3) proj = (cm / done) * len;
    }
    const cmEvo = cm !== null && cmLy ? ((cm - cmLy) / cmLy) * 100 : null;
    const cmNote = [
      proj !== null ? `Projection : ${fmt(proj, 0)} kWh` : "",
      cmLy !== null ? `${cap(month(0, -1))} (même période) : ${fmt(cmLy, 0)} kWh` : "",
    ].filter(Boolean).join("<br>");
    const week = this._config.show_week ? this._weekTiles(a, all) : "";
    const curMonth = this._tile(`${month(0)} en cours`, fmt(cm, 0), "kWh", cmEvo, cmNote, cmEvo !== null ? " sur la même période" : "");
    const lastMonth = this._tile(month(-1), fmt(lm, 0), "kWh", a.monthly_evolution, lmLy !== null ? `${cap(month(-1, -1))} : ${fmt(lmLy, 0)} kWh` : "");
    const year = this._tile(`Année ${now.getFullYear()}`, fmt(cy, 0), "kWh", a.yearly_evolution, cyLy !== null ? `À date en ${now.getFullYear() - 1} : ${fmt(cyLy, 0)} kWh` : "");
    const share = this._base ? this._baseAvgTile(all) : this._tile("Part heures pleines", fmt(hp, 1), "%", null, "de la consommation");
    // Disposition horizontale (avec la semaine) : 3 colonnes de 2 cases, de la plus courte période à la plus longue,
    // semaine | mois | année (en cours en haut, précédente en bas)
    if (week && this._config.tiles_horizontal) {
      return `<section class="tiles six h3">${week}${curMonth}${lastMonth}${year}${share}</section>`;
    }
    return `<section class="tiles${week ? " six" : ""}">${week}${curMonth}${lastMonth}${year}${share}</section>`;
  }

  /** Contrat Base : la part d'heures pleines n'a pas de sens, la tuile donne la moyenne par jour sur 30 jours. */
  _baseAvgTile(all) {
    const last = all.filter((d) => d.total !== null).slice(0, 30);
    const avg = last.length ? last.reduce((t, d) => t + d.total, 0) / last.length : null;
    return this._tile("Moyenne par jour", fmt(avg, 2), "kWh", null, last.length ? `sur les ${last.length} derniers jours` : "");
  }

  /* ---------------------------------------------------------- graphique */

  _chart(days) {
    const chrono = days.map((d, i) => ({ ...d, i })).reverse();
    const n = chrono.length;
    // Échelle sur la hauteur réellement dessinée : HC + HP peut dépasser le total « daily »
    // (sources MyElectricalData différentes), sinon la barre empilée sort du graphique (#23)
    const drawn = (d) => (d.hc !== null && d.hp !== null ? d.hc + d.hp : d.est ? d.est.hc + d.est.hp : d.total || 0);
    const max = Math.max(1, ...chrono.map(drawn)) * 1.08;
    const H = 100;
    const slot = 100 / n;
    const w = slot * 0.62;
    const bars = chrono
      .map((d, k) => {
        const x = k * slot + (slot - w) / 2;
        const tb = TEMPO[d.tempo] ? ` tb-${d.tempo}` : "";
        const sel = d.i === this._selected ? `<rect class="sel" x="${k * slot}" y="0" width="${slot}" height="${H}"/>` : "";
        let body = "";
        if (d.hc !== null && d.hp !== null) {
          const hHc = (d.hc / max) * H;
          const hHp = (d.hp / max) * H;
          body = `<rect class="hc${tb}" x="${x}" y="${H - hHc}" width="${w}" height="${hHc}"/>
                  <rect class="hp${tb}" x="${x}" y="${H - hHc - hHp}" width="${w}" height="${hHp}"/>`;
        } else if (d.est) {
          const hHc = (d.est.hc / max) * H;
          const hHp = (d.est.hp / max) * H;
          body = `<g class="est"><title>Total ${fmt(d.total, 2)} kWh, répartition HC/HP estimée</title>
                  <rect class="hc${tb}" x="${x}" y="${H - hHc}" width="${w}" height="${hHc}"/>
                  <rect class="hp${tb}" x="${x}" y="${H - hHc - hHp}" width="${w}" height="${hHp}"/></g>`;
        } else if (d.total !== null) {
          const h = (d.total / max) * H;
          body = `<rect class="${this._base ? "base" : "partial"}" x="${x}" y="${H - h}" width="${w}" height="${h}"/>`;
        }
        return `${sel}${body}<rect class="hit" data-i="${d.i}" x="${k * slot}" y="0" width="${slot}" height="${H}"/>`;
      })
      .join("");
    const showTempo = this._config.show_tempo !== false;
    const labels = chrono
      .map((d) => {
        const t = showTempo ? TEMPO[d.tempo] : null;
        const name = d.date ? d.date.toLocaleDateString("fr-FR", { weekday: n > 14 ? "narrow" : "short" }).replace(".", "") : "";
        const num = d.date ? d.date.getDate() : "";
        return `<button class="day ${t ? t.cls : ""} ${d.i === this._selected ? "on" : ""}" data-i="${d.i}" title="${t ? `Jour ${t.label.toLowerCase()}` : ""}">
          <span>${name}</span><b>${num}</b>${showTempo ? '<i class="dot"></i>' : ""}</button>`;
      })
      .join("");
    // Couleurs Tempo réglées : une paire HC / HP par couleur Tempo présente sur la période
    let legend = this._base ? '<i class="k-base"></i>Base' : '<i class="k-hc"></i>HC<i class="k-hp"></i>HP';
    if (!this._base && hasTempoColors(this._config)) {
      const present = TEMPO_KEYS.filter((t) => chrono.some((d) => d.tempo === t));
      const others = chrono.some((d) => !TEMPO[d.tempo] && (d.hc !== null || d.est));
      legend = `<span class="legend-t">HC / HP</span>${present.map((t) => `<i class="k-hc tb-${t}"></i><i class="k-hp tb-${t} pair"></i>${TEMPO[t].label}`).join("")}${
        others ? '<i class="k-hc"></i><i class="k-hp pair"></i>Autres' : ""}`;
    }
    return `<section class="chart">
      <div class="chart-h"><span>${n} derniers jours</span>
        <span class="legend">${legend}</span></div>
      <svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" role="img" aria-label="Consommation des ${n} derniers jours">${bars}</svg>
      <div class="days" style="grid-template-columns:repeat(${n},1fr)">${labels}</div>
    </section>`;
  }

  /** « · 0,87 € » après les kWh d'heures creuses ou pleines, si le coût est affiché et connu (issue #36). */
  _hcHpCost(d, k) {
    const c = this._config;
    const v = k === "hc" ? d.costHc : d.costHp;
    return c.show_cost && c.show_hc_hp_cost !== false && v !== null && v !== undefined ? ` · ${euro(v)}` : "";
  }

  _detail(d) {
    if (!d || !d.date) return "";
    const when = d.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    const t = this._config.show_tempo !== false ? TEMPO[d.tempo] : null;
    const parts = [`<b>${fmt(d.total, 2)} kWh</b>`];
    if (d.hc !== null && d.hp !== null) parts.push(`HC ${fmt(d.hc, 2)}${this._hcHpCost(d, "hc")}`, `HP ${fmt(d.hp, 2)}${this._hcHpCost(d, "hp")}`);
    else if (!this._base) parts.push("détail HC/HP en attente");
    if (d.cost !== null) parts.push(euro(d.cost));
    else if (d.costEst !== null) parts.push(`≈ ${euro(d.costEst)}`);
    const peak =
      d.mp !== null
        ? `Pic ${fmt(d.mp, 2)} kVA${d.mpTime ? ` à ${d.mpTime.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}` : ""}${d.mpOver ? ' <em class="warn">dépassement</em>' : ""}`
        : "";
    return `<section class="detail">
      <div class="detail-h">${t ? `<span class="tag ${t.cls}">${t.label}</span>` : ""}<span>${esc(cap(when))}</span></div>
      <div class="detail-v">${parts.join("<span class=\"sep\"></span>")}</div>
      ${peak ? `<div class="detail-p">${peak}</div>` : ""}
    </section>`;
  }

  /* ------------------------------------------------- puissance max */

  _power(days) {
    const withMp = days.filter((d) => d.mp !== null);
    if (!withMp.length) return "";
    const top = withMp.reduce((m, d) => (d.mp > m.mp ? d : m));
    const sub = MED.num(this._config.subscribed_power);
    const over = days.some((d) => d.mpOver);
    const pct = sub ? Math.min(100, (top.mp / sub) * 100) : null;
    const when = top.date ? top.date.toLocaleDateString("fr-FR", { day: "numeric", month: "long" }).replace(/^1 /, "1er ") : "";
    const hour = top.mpTime ? top.mpTime.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "";
    return `<section class="power ${over ? "is-over" : ""}">
      <div class="power-t"><span>Puissance maximale sur ${days.length} jours</span><b>${fmt(top.mp, 2)} kVA</b></div>
      ${pct !== null ? `<div class="gauge"><i style="width:${pct}%"></i></div>` : ""}
      <div class="power-n">Le ${esc(when)}${hour ? ` à ${hour}` : ""}${sub ? `, pour ${fmt(sub, 0)} kVA souscrits` : ""}${
        over ? ". Dépassement de la puissance souscrite sur la période." : ""
      }</div>
    </section>`;
  }

  /* ---------------------------------------------------------- EcoWatt */

  /** Signal EcoWatt de RTE : aujourd'hui, et demain / après-demain (ecowatt_j1, ecowatt_j2) s'ils existent.
   *  Libellés et textes repris de monecowatt.fr. Une ligne par jour ; aujourd'hui est masqué sans données,
   *  demain et après-demain affichent « Prévisions à venir » comme le site tant que RTE n'a pas publié.
   *  Frise des 24 heures d'après hourly_values ou forecast (0 : heure décarbonée, 1 vert, 2 orange, 3 rouge). */
  _ecowatt() {
    const c = this._config;
    if (c.show_ecowatt === false) return "";
    const LEVELS = {
      1: { cls: "e-ok", label: "Pas d'alerte" },
      2: { cls: "e-warn", label: "Système électrique tendu", note: "Les éco-gestes sont les bienvenus." },
      3: { cls: "e-alert", label: "Système électrique très tendu", note: "Des coupures sont inévitables si nous ne baissons pas notre consommation." },
    };
    const NAMES = ["Aujourd'hui", "Demain", "Après-demain"];
    const now = new Date();
    const rows = [];
    this._ecoDays().forEach(({ id, st }, n) => {
      if (!st) return;
      const lvl = LEVELS[ecoLevel(st.state)] || null;
      if (!lvl && n === 0) return; // aujourd'hui sans données : rien, comme avant
      const a = st.attributes || {};
      // jour : libellé du capteur s'il en a un, sinon Aujourd'hui / Demain / Après-demain, avec la date
      const d = MED.date(a.date);
      const date = d ? d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" }).replace(".", "") : "";
      const name = a.day_label ? String(a.day_label) : NAMES[n];
      const hours = lvl && c.show_ecowatt_hours !== false ? this._ecoHours(a, n === 0 && (!d || d.toDateString() === now.toDateString()) ? now.getHours() : -1) : "";
      rows.push(`<div class="eco-row ${lvl ? lvl.cls : "e-none"}" title="${esc(id)} : ${esc(st.state)}${a.message ? ` · ${esc(a.message)}` : ""}">
        <span class="eco-d">${esc(name)}${date ? ` <small>${esc(date)}</small>` : ""}</span>
        <span class="eco-v"><span class="dot"></span>${lvl ? esc(lvl.label) : "Prévisions à venir"}</span>
        ${lvl && lvl.note ? `<span class="eco-n">${esc(lvl.note)}</span>` : ""}
        ${hours}
      </div>`);
    });
    if (!rows.length) return "";
    const green = rows.some((r) => /class="eco-h z[ "]/.test(r));
    return `<section class="eco"><div class="eco-t"><span class="eco-l">EcoWatt</span>${
      green ? '<span class="eco-k"><i class="z"></i>heures décarbonées</span>' : ""}</div>${rows.join("")}</section>`;
  }

  /** Jours EcoWatt à afficher : aujourd'hui, puis demain et après-demain si show_ecowatt_days.
   *  MyElectricalData : un capteur par jour (ecowatt, ecowatt_j1, ecowatt_j2).
   *  Linky TIC : un seul capteur dont l'attribut jours donne chaque jour ({jour, niveau, heures, message}) ;
   *  ses jours deviennent des états au format MyElectricalData (date, hourly_values, message). */
  _ecoDays() {
    const c = this._config;
    const count = c.show_ecowatt_days !== false ? 3 : 1;
    const main = this._state(c.ecowatt);
    const jours = main?.attributes?.jours;
    if (Array.isArray(jours)) {
      const today = new Date();
      const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      return Array.from({ length: count }, (_, n) => {
        const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + n);
        const j = jours.find((x) => x && String(x.jour).slice(0, 10) === key(d));
        if (!j) return { id: c.ecowatt, st: n ? { state: "unknown", attributes: { date: key(d) } } : null };
        return {
          id: c.ecowatt,
          st: {
            state: String(j.niveau ?? "unknown"),
            attributes: { date: key(d), hourly_values: Array.isArray(j.heures) ? j.heures : undefined, message: j.message },
          },
        };
      });
    }
    return [c.ecowatt, c.ecowatt_j1, c.ecowatt_j2].slice(0, count).map((id) => ({ id, st: this._state(id) }));
  }

  /** Frise des 24 heures d'un jour EcoWatt (hourly_values, ou forecast {"00 h": 1, …}). Rien si les heures manquent. */
  _ecoHours(a, current) {
    let vals = Array.isArray(a.hourly_values) ? a.hourly_values.map(Number) : null;
    if ((!vals || vals.length < 24) && a.forecast && typeof a.forecast === "object") {
      vals = Array.from({ length: 24 }, (_, h) => {
        const v = a.forecast[`${String(h).padStart(2, "0")} h`] ?? a.forecast[`${h} h`] ?? a.forecast[`${String(h).padStart(2, "0")}h`];
        return v === undefined ? NaN : Number(v);
      });
    }
    if (!vals || vals.length < 24 || vals.slice(0, 24).every((v) => !Number.isFinite(v))) return "";
    const CLS = { 0: "z", 1: "g", 2: "o", 3: "r" };
    const TXT = { 0: "production décarbonée", 1: "pas d'alerte", 2: "système tendu", 3: "système très tendu" };
    const cells = vals.slice(0, 24).map((v, h) => {
      const k = CLS[v] || "u";
      return `<i class="eco-h ${k}${h === current ? " now" : ""}" title="${h} h - ${h + 1} h : ${TXT[v] || "inconnu"}"></i>`;
    }).join("");
    return `<span class="eco-hours" aria-label="Signal EcoWatt heure par heure">${cells}</span>
      <span class="eco-hl"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></span>`;
  }

  /* ----------------------------------------------------------- pied */

  _footer(all, prices, hpPct) {
    const last = all.find((d) => d.total !== null && d.date);
    const bits = [];
    if (last) bits.push(`Données Enedis jusqu'au ${last.date.toLocaleDateString("fr-FR")}`);
    if (this._config.show_cost) {
      const abo = this._subscription ? `abonnement compris (${euro(this._subscription)}/mois)` : "hors abonnement";
      bits.push(this._manualPriced
        ? `coûts estimés ${abo}, au prix saisi dans la carte`
        : this._offerPriced
        ? `coûts estimés ${abo}, au prix de l'offre choisie dans ${this._state(this._config.entity)?.attributes?.serviceEnedis === "linky-tic" ? "Linky TIC" : "MyElectricalData"}`
        : prices ? `coûts estimés ${abo}, au prix Tempo du jour` : "prix Tempo introuvables, coûts masqués");
    }
    if (all.some((d) => d.est) && hpPct !== null) bits.push(`barres claires : répartition HC/HP estimée (${fmt(hpPct, 1)} % HP)`);
    return `<footer>${bits.join(", ")}.</footer>`;
  }
}

/* ------------------------------------------------- production et bilan */

const PROD_DEFAULTS = {
  title: "",
  mode: "production",
  days: 14,
  consumption_entity: "",
  sale_price: null,
  theme: "v2",
  show_pdl: true,
};

const SUN_ICON = `<svg viewBox="0 0 32 32" aria-hidden="true"><circle class="sun" cx="16" cy="16" r="5.5"/><path class="rays" d="M16 3.5v3.5M16 25v3.5M3.5 16H7M25 16h3.5M7.2 7.2l2.5 2.5M22.3 22.3l2.5 2.5M7.2 24.8l2.5-2.5M22.3 9.7l2.5-2.5"/></svg>`;

const dayKey = (d) => (d ? `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}` : "");
const hhmm = (d) => (d ? d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }) : "");
const longDay = (d) => (d ? cap(d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })) : "Hier");

/** Projection fin de mois à partir du cumul du mois en cours (au moins 3 jours de données). */
function monthProjection(cm, all) {
  const now = new Date();
  const last = all.find((d) => d.total !== null && d.date);
  if (cm === null || !last || last.date.getMonth() !== now.getMonth() || last.date.getFullYear() !== now.getFullYear()) return null;
  const done = last.date.getDate();
  if (done < 3) return null;
  return (cm / done) * new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
}

class ContentCardLinkyNewProduction extends HTMLElement {
  static getConfigElement() {
    return document.createElement("content-card-linky-new-production-editor");
  }

  static getStubConfig(hass) {
    const ids = Object.keys(hass?.states || {});
    const prod = ids.find((id) => /^sensor\.linky_\d+_production$/.test(id));
    const pdl = prod ? prod.match(/linky_(\d+)_/)[1] : null;
    const cons = pdl ? ids.find((id) => id === `sensor.linky_${pdl}_consumption`) : null;
    return { entity: prod || "sensor.linky_<pdl>_production", ...(cons ? { consumption_entity: cons } : {}) };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("Indiquez l'entité de production (sensor.linky_<pdl>_production).");
    const mode = config.mode === "bilan" ? "bilan" : "production";
    if (mode === "bilan" && !config.consumption_entity) {
      throw new Error("Le mode bilan a besoin de l'entité de consommation (consumption_entity : sensor.linky_<pdl>_consumption).");
    }
    this._config = { ...PROD_DEFAULTS, ...config, mode, days: Number(config.days || PROD_DEFAULTS.days) };
    this._selected = 0;
    this._sig = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (ev) => {
        const t = ev.target.closest("[data-i]");
        if (!t) return;
        this._selected = Number(t.dataset.i);
        this._render(true);
      });
    }
    this._render(true);
  }

  set hass(hass) {
    this._hass = hass;
    if (this._baseConfig) this._config = withAliases(this._baseConfig, hass);
    this._render(false);
  }

  getCardSize() {
    return 6;
  }

  _state(id) {
    return id ? this._hass?.states?.[id] : undefined;
  }

  _signature() {
    const c = this._config;
    const ids = [c.entity, c.mode === "bilan" ? c.consumption_entity : null];
    return `${c.theme}|${this._hass?.themes?.darkMode}|` + ids.map((id) => this._state(id)?.last_updated || "-").join("|");
  }

  _price() {
    const p = MED.num(this._config.sale_price);
    return p !== null && p > 0 ? p : null;
  }

  _render(force) {
    if (!this._config || !this._hass || !this.shadowRoot) return;
    const sig = this._signature();
    if (!force && sig === this._sig) return;
    this._sig = sig;

    const c = this._config;
    const theme = themeClass(c.theme, this._hass);
    const prod = this._state(c.entity);
    const cons = c.mode === "bilan" ? this._state(c.consumption_entity) : null;
    const missing = !prod ? c.entity : c.mode === "bilan" && !cons ? c.consumption_entity : null;
    if (missing) {
      this.shadowRoot.innerHTML = `${STYLE}${PROD_STYLE}<ha-card class="${theme}"><div class="empty">
        <strong>Entité introuvable : ${esc(missing)}</strong>
        <span>Le capteur <code>sensor.linky_&lt;pdl&gt;_production</code> n'est créé par l'export Home Assistant de
        MyElectricalData que pour un point de livraison qui a de la production (panneaux solaires, etc.).</span></div></ha-card>`;
      return;
    }

    const pdl = (c.entity.match(/linky_(\d+)_/) || [])[1];
    const pa = prod.attributes || {};
    const pAll = MED.days(pa);
    let body;
    if (c.mode === "bilan") {
      const ca = cons.attributes || {};
      const byDay = new Map(MED.days(ca).map((d) => [dayKey(d.date), d]));
      const all = pAll
        .filter((d) => d.date)
        .map((d) => {
          const k = byDay.get(dayKey(d.date));
          const out = d.total;
          const inn = k ? k.total : null;
          return { date: d.date, out, inn, net: out !== null && inn !== null ? out - inn : null };
        });
      const shown = all.slice(0, Math.max(1, Math.min(c.days, all.length)));
      if (this._selected >= shown.length) this._selected = 0;
      body = `${this._balanceHero(all)}${this._balanceTiles(pa, ca)}${this._balanceChart(shown)}
        ${this._selected > 0 ? this._balanceDetail(shown[this._selected]) : ""}${this._balanceFooter(all)}`;
    } else {
      const shown = pAll.slice(0, Math.max(1, Math.min(c.days, pAll.length)));
      if (this._selected >= shown.length) this._selected = 0;
      body = `${this._prodHero(pAll[0], pa)}${this._prodTiles(pa, pAll, shown)}${this._prodChart(shown)}
        ${this._selected > 0 ? this._prodDetail(shown[this._selected]) : ""}${this._prodFooter(pAll)}`;
    }
    this.shadowRoot.innerHTML = `${STYLE}${PROD_STYLE}<ha-card class="${theme} prod">${this._header(pdl)}${body}</ha-card>`;
  }

  _header(pdl) {
    const c = this._config;
    const title = c.title || (c.mode === "bilan" ? "Bilan réseau" : "Production");
    return `<header>
      <div class="brand">${SUN_ICON}
        <div><div class="title">${esc(title)}</div>${pdl && c.show_pdl !== false ? `<div class="sub">PDL ${pdl}</div>` : ""}</div>
      </div>
    </header>`;
  }

  _evo(evo, suffix = " par rapport à la veille") {
    const e = MED.num(evo);
    // Pour la production, une hausse est une bonne nouvelle : couleurs inversées par rapport à la consommation.
    return e !== null ? `<div class="evo ${e > 0 ? "down" : "up"}">${e > 0 ? "+" : ""}${fmt(e, 1)} %${suffix}</div>` : "";
  }

  /* ------------------------------------------------- mode production */

  _prodHero(day, a) {
    if (!day) return "";
    const total = MED.num(a.yesterday) ?? day.total;
    const price = this._price();
    const peak = day.mp !== null ? `Pic d'injection ${fmt(day.mp, 2)} kW${day.mpTime ? ` à ${hhmm(day.mpTime)}` : ""}` : "";
    return `<section class="hero">
      <div>
        <div class="hero-l">${esc(longDay(day.date))}</div>
        <div class="hero-v pv">${fmt(total, 2)}<span>kWh</span></div>
        ${this._evo(a.yesterday_evolution)}
      </div>
      <div class="hero-r">
        ${
          price !== null && total !== null
            ? `<div class="cost">${euro(total * price)}</div><div class="cost-l">rachat estimé à ${Number(price).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 4 })} €/kWh</div>${peak ? `<div class="hero-p">${peak}</div>` : ""}`
            : peak
              ? `<div class="peak">${fmt(day.mp, 2)}<span>kW</span></div><div class="cost-l">pic d'injection${day.mpTime ? ` à ${hhmm(day.mpTime)}` : ""}</div>`
              : ""
        }
      </div>
    </section>`;
  }

  _prodTiles(a, all, shown) {
    const now = new Date();
    const month = (offset) => new Date(now.getFullYear(), now.getMonth() + offset, 1).toLocaleDateString("fr-FR", { month: "long" });
    const cm = MED.num(a.current_month);
    const cmLy = MED.num(a.current_month_last_year);
    const lm = MED.num(a.last_month);
    const lmLy = MED.num(a.last_month_last_year);
    const cy = MED.num(a.current_year);
    const cyLy = MED.num(a.current_year_last_year);
    const proj = monthProjection(cm, all);
    const best = shown.filter((d) => d.total !== null).reduce((m, d) => (!m || d.total > m.total ? d : m), null);
    const tile = (label, value, unit, evo, note) => `<div class="tile">
      <div class="tile-l">${cap(label)}</div><div class="tile-v">${value}<span>${unit}</span></div>
      ${this._evo(evo, "")}${note ? `<div class="tile-n">${note}</div>` : ""}</div>`;
    return `<section class="tiles">
      ${tile(`${month(0)} en cours`, fmt(cm, 0), "kWh", null, [proj !== null ? `Projection : ${fmt(proj, 0)} kWh` : "", cmLy !== null ? `L'an dernier : ${fmt(cmLy, 0)} kWh` : ""].filter(Boolean).join("<br>"))}
      ${tile(month(-1), fmt(lm, 0), "kWh", a.monthly_evolution, lmLy !== null ? `L'an dernier : ${fmt(lmLy, 0)} kWh` : "")}
      ${tile(`Année ${now.getFullYear()}`, fmt(cy, 0), "kWh", a.yearly_evolution, cyLy !== null ? `À date en ${now.getFullYear() - 1} : ${fmt(cyLy, 0)} kWh` : "")}
      ${tile("Meilleur jour", fmt(best ? best.total : null, 1), "kWh", null, best && best.date ? `Le ${best.date.toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}` : "")}
    </section>`;
  }

  _labels(chrono, n) {
    return chrono
      .map((d) => {
        const name = d.date ? d.date.toLocaleDateString("fr-FR", { weekday: n > 14 ? "narrow" : "short" }).replace(".", "") : "";
        return `<button class="day ${d.i === this._selected ? "on" : ""}" data-i="${d.i}"><span>${name}</span><b>${d.date ? d.date.getDate() : ""}</b></button>`;
      })
      .join("");
  }

  _prodChart(days) {
    const chrono = days.map((d, i) => ({ ...d, i })).reverse();
    const n = chrono.length;
    const max = Math.max(0.1, ...chrono.map((d) => d.total || 0)) * 1.08;
    const H = 100;
    const slot = 100 / n;
    const w = slot * 0.62;
    const bars = chrono
      .map((d, k) => {
        const x = k * slot + (slot - w) / 2;
        const sel = d.i === this._selected ? `<rect class="sel" x="${k * slot}" y="0" width="${slot}" height="${H}"/>` : "";
        const h = d.total !== null ? (d.total / max) * H : 0;
        const bar = d.total !== null ? `<rect class="pv" x="${x}" y="${H - h}" width="${w}" height="${h}"/>` : "";
        return `${sel}${bar}<rect class="hit" data-i="${d.i}" x="${k * slot}" y="0" width="${slot}" height="${H}"/>`;
      })
      .join("");
    return `<section class="chart">
      <div class="chart-h"><span>${n} derniers jours</span><span class="legend"><i class="k-pv"></i>Production</span></div>
      <svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" role="img" aria-label="Production des ${n} derniers jours">${bars}</svg>
      <div class="days" style="grid-template-columns:repeat(${n},1fr)">${this._labels(chrono, n)}</div>
    </section>`;
  }

  _prodDetail(d) {
    if (!d || !d.date) return "";
    const price = this._price();
    const parts = [`<b>${fmt(d.total, 2)} kWh</b>`];
    if (price !== null && d.total !== null) parts.push(`≈ ${euro(d.total * price)}`);
    if (d.mp !== null) parts.push(`pic ${fmt(d.mp, 2)} kW${d.mpTime ? ` à ${hhmm(d.mpTime)}` : ""}`);
    return `<section class="detail">
      <div class="detail-h"><span>${esc(longDay(d.date))}</span></div>
      <div class="detail-v">${parts.join('<span class="sep"></span>')}</div>
    </section>`;
  }

  _prodFooter(all) {
    const last = all.find((d) => d.total !== null && d.date);
    const bits = [];
    if (last) bits.push(`Données Enedis jusqu'au ${last.date.toLocaleDateString("fr-FR")}`);
    bits.push("énergie mesurée par le compteur Linky : surplus injecté sur le réseau (vente du surplus) ou production totale (vente totale)");
    return `<footer>${bits.join(", ")}.</footer>`;
  }

  /* ------------------------------------------------------ mode bilan */

  _balanceHero(all) {
    const day = all.find((d) => d.net !== null) || all[0];
    if (!day) return "";
    const net = day.net;
    const ratio = day.inn ? (day.out / day.inn) * 100 : null;
    const total = (day.out || 0) + (day.inn || 0);
    const outPct = total > 0 ? ((day.out || 0) / total) * 100 : 50;
    return `<section class="hero">
      <div>
        <div class="hero-l">${esc(longDay(day.date))} · solde réseau</div>
        <div class="hero-v ${net === null ? "" : net >= 0 ? "pos" : "neg"}">${net === null ? "—" : `${net > 0 ? "+" : ""}${fmt(net, 2)}`}<span>kWh</span></div>
        <div class="tile-n">${net === null ? "" : net >= 0 ? "Plus d'énergie injectée que soutirée" : "Plus d'énergie soutirée qu'injectée"}</div>
      </div>
      <div class="hero-r">
        ${ratio !== null ? `<div class="peak">${fmt(ratio, 0)}<span>%</span></div><div class="cost-l">injecté / soutiré</div>` : ""}
      </div>
      <div class="split"><div class="bar"><i class="out" style="width:${outPct}%"></i><i class="in" style="width:${100 - outPct}%"></i></div>
        <div class="split-l"><span class="k-out">Injecté ${fmt(day.out, 2)} kWh</span><span class="k-in">Soutiré ${fmt(day.inn, 2)} kWh</span></div></div>
    </section>`;
  }

  _balanceTiles(pa, ca) {
    const now = new Date();
    const out = MED.num(pa.current_month);
    const inn = MED.num(ca.current_month);
    const yOut = MED.num(pa.current_year);
    const yIn = MED.num(ca.current_year);
    const sign = (v) => (v === null ? "—" : `${v > 0 ? "+" : ""}${fmt(v, 0)}`);
    const mNet = out !== null && inn !== null ? out - inn : null;
    const yNet = yOut !== null && yIn !== null ? yOut - yIn : null;
    const month = cap(now.toLocaleDateString("fr-FR", { month: "long" }));
    const tile = (label, value, note, cls = "") => `<div class="tile"><div class="tile-l">${label}</div>
      <div class="tile-v ${cls}">${value}<span>kWh</span></div>${note ? `<div class="tile-n">${note}</div>` : ""}</div>`;
    const cls = (v) => (v === null ? "" : v >= 0 ? "pos" : "neg");
    return `<section class="tiles">
      ${tile(`${month} · injecté`, fmt(out, 0), "")}
      ${tile(`${month} · soutiré`, fmt(inn, 0), "")}
      ${tile(`${month} · solde`, sign(mNet), mNet !== null && inn ? `Injecté / soutiré : ${fmt((out / inn) * 100, 0)} %` : "", cls(mNet))}
      ${tile(`Année ${now.getFullYear()} · solde`, sign(yNet), yNet !== null && yIn ? `Injecté / soutiré : ${fmt((yOut / yIn) * 100, 0)} %` : "", cls(yNet))}
    </section>`;
  }

  _balanceChart(days) {
    const chrono = days.map((d, i) => ({ ...d, i })).reverse();
    const n = chrono.length;
    const up = Math.max(0.1, ...chrono.map((d) => d.out || 0));
    const down = Math.max(0.1, ...chrono.map((d) => d.inn || 0));
    const H = 100;
    const zero = (up / (up + down)) * H * 0.96 + 2;
    const scale = (H - 4) / (up + down);
    const slot = 100 / n;
    const w = slot * 0.62;
    const bars = chrono
      .map((d, k) => {
        const x = k * slot + (slot - w) / 2;
        const sel = d.i === this._selected ? `<rect class="sel" x="${k * slot}" y="0" width="${slot}" height="${H}"/>` : "";
        const hOut = d.out !== null ? d.out * scale : 0;
        const hIn = d.inn !== null ? d.inn * scale : 0;
        return `${sel}${hOut ? `<rect class="out" x="${x}" y="${zero - hOut}" width="${w}" height="${hOut}"/>` : ""}${
          hIn ? `<rect class="in" x="${x}" y="${zero}" width="${w}" height="${hIn}"/>` : ""
        }<rect class="hit" data-i="${d.i}" x="${k * slot}" y="0" width="${slot}" height="${H}"/>`;
      })
      .join("");
    return `<section class="chart">
      <div class="chart-h"><span>${n} derniers jours</span><span class="legend"><i class="k-out"></i>Injecté<i class="k-in"></i>Soutiré</span></div>
      <svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" role="img" aria-label="Énergie injectée et soutirée des ${n} derniers jours">
        ${bars}<line class="zero" x1="0" x2="100" y1="${zero}" y2="${zero}"/></svg>
      <div class="days" style="grid-template-columns:repeat(${n},1fr)">${this._labels(chrono, n)}</div>
    </section>`;
  }

  _balanceDetail(d) {
    if (!d || !d.date) return "";
    const parts = [`Injecté <b>${fmt(d.out, 2)} kWh</b>`, `Soutiré <b>${fmt(d.inn, 2)} kWh</b>`];
    if (d.net !== null) parts.push(`Solde <b class="${d.net >= 0 ? "pos" : "neg"}">${d.net > 0 ? "+" : ""}${fmt(d.net, 2)} kWh</b>`);
    return `<section class="detail">
      <div class="detail-h"><span>${esc(longDay(d.date))}</span></div>
      <div class="detail-v">${parts.join('<span class="sep"></span>')}</div>
    </section>`;
  }

  _balanceFooter(all) {
    const last = all.find((d) => d.net !== null);
    const bits = [];
    if (last) bits.push(`Données Enedis jusqu'au ${last.date.toLocaleDateString("fr-FR")}`);
    bits.push("échanges avec le réseau mesurés par le compteur Linky ; l'énergie produite et consommée sur place (autoconsommation) n'est pas visible par Enedis");
    return `<footer>${bits.join(", ")}.</footer>`;
  }
}

const PROD_STYLE = `<style>
ha-card.prod { --med-pv: #f5b82e; --med-out: #f5b82e; --med-in: #4a7bd8; --med-pos: #5fcf8a; --med-neg: #f08a4b; }
ha-card.prod.light { --med-pv: #d99a06; --med-out: #d99a06; --med-pos: #1d8a4b; --med-neg: #c2560f; }
.brand .sun { fill: var(--med-pv); }
.brand .rays { stroke: var(--med-pv); stroke-width: 2.2; stroke-linecap: round; }
.hero-v.pv { color: var(--med-text); }
.peak { font-size: 1.6rem; font-weight: 700; color: var(--med-pv); }
.peak span { font-size: .85rem; font-weight: 500; color: var(--med-muted); margin-left: 3px; }
.pos { color: var(--med-pos); } .neg { color: var(--med-neg); }
.bar .out { background: var(--med-out); } .bar .in { background: var(--med-in); }
.k-out { color: var(--med-out); } .k-in { color: #8fb0f0; }
ha-card.light .k-in { color: #2f5fb8; }
.legend .k-pv, .legend .k-out { background: var(--med-out); } .legend .k-in { background: var(--med-in); }
.chart rect.pv, .chart rect.out { fill: var(--med-out); } .chart rect.in { fill: var(--med-in); }
.chart line.zero { stroke: var(--med-muted); stroke-width: .4; vector-effect: non-scaling-stroke; opacity: .6; }
</style>`;

/* ---------------------------------------------------------------- Gazpar */

/** Lecture du capteur de l'intégration home-assistant-gazpar (ssenart) : sensor.gazpar et ses
 *  attributs daily, weekly, monthly, yearly (listes de la plus ancienne à la plus récente). */
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const GAS = {
  /** "13/10/2022" -> date locale */
  date(s) {
    const m = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(String(s || ""));
    return m ? new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1])) : null;
  },
  /** "Novembre 2022" ou "11/2022" -> 1er du mois */
  month(s) {
    const t = String(s || "").trim().toLowerCase();
    let m = /^(\d{1,2})\/(\d{4})$/.exec(t);
    if (m) return new Date(Number(m[2]), Number(m[1]) - 1, 1);
    m = /^([a-zéèûô]+)\.?\s+(\d{4})$/.exec(t.normalize("NFC"));
    if (m) {
      const i = MOIS.findIndex((x) => x === m[1] || x.normalize("NFD").replace(/[̀-ͯ]/g, "") === m[1].normalize("NFD").replace(/[̀-ͯ]/g, ""));
      if (i >= 0) return new Date(Number(m[2]), i, 1);
    }
    return GAS.date(s);
  },
  num(v) {
    if (v === undefined || v === null || v === "") return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  },
  list(v) { return Array.isArray(v) ? v : []; },
  /** Séries triées de la plus récente à la plus ancienne. */
  parse(a) {
    const desc = (x, y) => (y.date?.getTime() || 0) - (x.date?.getTime() || 0);
    const days = GAS.list(a.daily).map((d) => ({
      date: GAS.date(d.time_period), kwh: GAS.num(d.energy_kwh), m3: GAS.num(d.volume_m3),
      start: GAS.num(d.start_index_m3), end: GAS.num(d.end_index_m3), factor: GAS.num(d["converter_factor_kwh/m3"]),
      temp: GAS.num(d.temperature_degC), type: d.type ? String(d.type) : "",
    })).filter((d) => d.date).sort(desc);
    const weeks = GAS.list(a.weekly).map((w) => {
      const t = String(w.time_period || ""), dates = t.match(/\d{1,2}\/\d{1,2}\/\d{4}/g) || [];
      return { date: GAS.date(dates[0]), end: GAS.date(dates[1]), label: t, kwh: GAS.num(w.energy_kwh), m3: GAS.num(w.volume_m3) };
    })
      .filter((w) => w.date).sort(desc);
    const months = GAS.list(a.monthly).map((m) => ({ date: GAS.month(m.time_period), kwh: GAS.num(m.energy_kwh), m3: GAS.num(m.volume_m3) }))
      .filter((m) => m.date).sort(desc);
    const years = GAS.list(a.yearly).map((y) => ({ year: Number(String(y.time_period || "").match(/\d{4}/)?.[0]), kwh: GAS.num(y.energy_kwh), m3: GAS.num(y.volume_m3) }))
      .filter((y) => Number.isFinite(y.year)).sort((x, y) => y.year - x.year);
    return { days, weeks, months, years };
  },
  /** Le jour est-il une estimation (relevé manquant) plutôt qu'une mesure ? */
  est(d) { return /estim/i.test(d.type || ""); },
  /** Réponse de recorder/statistics_during_period (période « day », type « change ») -> jours,
   *  du plus récent au plus ancien. « start » est en millisecondes (HA récent), en secondes ou en ISO. */
  stats(list) {
    return GAS.list(list).map((s) => {
      let t = typeof s.start === "number" ? s.start : Date.parse(s.start);
      if (Number.isFinite(t) && t < 1e12) t *= 1000;
      const date = new Date(t);
      date.setHours(0, 0, 0, 0);
      return { date, kwh: GAS.num(s.change), m3: null, start: null, end: null, factor: null, temp: null, type: "", stat: true };
    }).filter((d) => Number.isFinite(d.date.getTime()) && d.kwh !== null).sort((x, y) => y.date - x.date);
  },
};

const GAS_DEFAULTS = {
  title: "Gazpar",
  days: 14,
  statistics: true,
  price: null,
  show_pce: true,
  theme: "v2",
  font_size: 100,
};

const FLAME_ICON = `<svg viewBox="0 0 32 32" aria-hidden="true"><path class="flame" d="M16 3.5c1.2 4.2 6.8 7.4 6.8 14a6.8 6.8 0 0 1-13.6 0c0-3.4 1.7-5.6 3.3-7.3.3 2 1.4 3.4 2.7 3.9-.9-3.8.1-7.6.8-10.6z"/><path class="core" d="M16 28.2a3.5 3.5 0 0 1-3.5-3.5c0-2.2 1.9-3.4 2.6-5.3 1.6 1.5 4.4 3 4.4 5.3a3.5 3.5 0 0 1-3.5 3.5z"/></svg>`;

class ContentCardLinkyNewGazpar extends HTMLElement {
  static getConfigElement() {
    return document.createElement("content-card-linky-new-gazpar-editor");
  }

  static getStubConfig(hass) {
    const states = hass?.states || {};
    const id = Object.keys(states).find((k) => k.startsWith("sensor.") && Array.isArray(states[k].attributes?.daily) && "pce" in (states[k].attributes || {}))
      || (states["sensor.gazpar"] ? "sensor.gazpar" : null);
    return { entity: id || "sensor.gazpar" };
  }

  setConfig(config) {
    if (!config || !config.entity) throw new Error("Indiquez l'entité Gazpar (sensor.gazpar de l'intégration home-assistant-gazpar).");
    this._config = { ...GAS_DEFAULTS, ...config, days: Number(config.days || GAS_DEFAULTS.days) };
    this._selected = 0;
    this._sig = null;
    this._stats = null;
    this._statsKey = null;
    this._statsError = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (ev) => {
        const t = ev.target.closest("[data-i]");
        if (!t) return;
        this._selected = Number(t.dataset.i);
        this._render(true);
      });
    }
    this._render(true);
  }

  set hass(hass) {
    this._hass = hass;
    this._render(false);
  }

  getCardSize() {
    return 6;
  }

  _price() {
    const p = positivePrice(this._config.price);
    return p;
  }

  /** Statistiques long terme du recorder (variation quotidienne de l'énergie), pour les jours que
   *  l'attribut daily ne contient plus. Relues quand le capteur change ou le lendemain. */
  _loadStats(st) {
    const c = this._config, hass = this._hass;
    if (c.statistics === false || typeof hass?.callWS !== "function") return;
    const id = c.statistic_id || c.entity;
    const key = `${id}|${c.days}|${st?.last_updated || "-"}|${new Date().toDateString()}`;
    if (key === this._statsKey) return;
    this._statsKey = key;
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - c.days - 7);
    hass.callWS({
      type: "recorder/statistics_during_period", start_time: start.toISOString(), end_time: new Date().toISOString(),
      statistic_ids: [id], period: "day", types: ["change"], units: { energy: "kWh" },
    }).then((r) => {
      if (key !== this._statsKey) return;
      this._stats = GAS.stats(r?.[id]);
      this._statsError = this._stats.length ? null : `aucune statistique pour ${id}`;
      this._render(true);
    }).catch((e) => {
      if (key !== this._statsKey) return;
      this._stats = null;
      this._statsError = e?.message || String(e);
      this._render(true);
    });
  }

  /** Relevés de l'attribut daily, complétés par les statistiques pour les jours plus anciens. */
  _series(days) {
    const c = this._config;
    if (days.length >= c.days || c.statistics === false || !this._stats) return days;
    const oldest = days.length ? days[days.length - 1].date : null;
    return days.concat(this._stats.filter((s) => !oldest || s.date < oldest));
  }

  _render(force) {
    if (!this._config || !this._hass || !this.shadowRoot) return;
    const c = this._config;
    const st = this._hass.states?.[c.entity];
    const sig = `${c.theme}|${this._hass?.themes?.darkMode}|${st?.last_updated || "-"}`;
    if (!force && sig === this._sig) return;
    this._sig = sig;
    const theme = themeClass(c.theme, this._hass);
    if (!st) {
      this.shadowRoot.innerHTML = `${STYLE}${GAS_STYLE}<ha-card class="${theme} gas"${hcHpStyle(c)}><div class="empty">
        <strong>Entité introuvable : ${esc(c.entity)}</strong>
        <span>La carte lit le capteur de l'intégration <a href="https://github.com/ssenart/home-assistant-gazpar" target="_blank" rel="noopener">home-assistant-gazpar</a>
        (HACS), par défaut <code>sensor.gazpar</code>.</span></div></ha-card>`;
      return;
    }
    const a = st.attributes || {};
    const data = GAS.parse(a);
    if (data.days.length < c.days) this._loadStats(st);
    const series = this._series(data.days);
    const shown = series.slice(0, Math.max(1, Math.min(c.days, series.length)));
    if (this._selected >= shown.length) this._selected = 0;
    const errors = [].concat(a.errorMessages || a.error_messages || []).filter(Boolean);
    const body = data.days.length
      ? `${this._hero(data.days)}${this._tiles(data)}${this._chart(shown)}${this._selected > 0 ? this._detail(shown[this._selected]) : ""}`
      : `<div class="empty"><span>Pas encore de relevé quotidien dans <code>${esc(c.entity)}</code> : GRDF publie les données avec un à trois jours de retard.</span></div>`;
    this.shadowRoot.innerHTML = `${STYLE}${GAS_STYLE}<ha-card class="${theme} gas"${hcHpStyle(c)}>${this._header(a)}${body}
      ${errors.length ? `<div class="gas-err">${errors.map((e) => esc(e)).join("<br>")}</div>` : ""}${this._footer(data.days)}</ha-card>`;
  }

  _header(a) {
    const c = this._config;
    const pce = a.pce ? String(a.pce) : "";
    return `<header>
      <div class="brand">${FLAME_ICON}
        <div><div class="title">${esc(c.title || "Gazpar")}</div>${pce && c.show_pce !== false ? `<div class="sub">PCE ${esc(pce)}</div>` : ""}</div>
      </div>
    </header>`;
  }

  /** Évolution en % : une hausse de consommation est en orange, une baisse en vert. */
  _evo(cur, prev, suffix) {
    if (cur === null || prev === null || !prev) return "";
    const e = ((cur - prev) / prev) * 100;
    return `<div class="evo ${e > 0 ? "up" : "down"}">${e > 0 ? "+" : ""}${fmt(e, 1)} %${suffix}</div>`;
  }

  _hero(days) {
    const d = days.find((x) => x.kwh !== null) || days[0];
    const price = this._price();
    const week = days.find((x) => x.date && d.date && Math.round((d.date - x.date) / 86400000) === 7);
    const bits = [d.m3 !== null ? `${fmt(d.m3, 2)} m³` : "", d.temp !== null ? `${fmt(d.temp, 1)} °C` : "", GAS.est(d) ? "estimé" : ""].filter(Boolean);
    return `<section class="hero">
      <div>
        <div class="hero-l">${esc(longDay(d.date))}</div>
        <div class="hero-v">${fmt(d.kwh, 1)}<span>kWh</span></div>
        ${this._evo(d.kwh, week ? week.kwh : null, ` par rapport au ${week ? week.date.toLocaleDateString("fr-FR", { weekday: "long" }) : ""} précédent`)}
      </div>
      <div class="hero-r">
        ${price !== null && d.kwh !== null
          ? `<div class="cost">${euro(d.kwh * price)}</div><div class="cost-l">à ${Number(price).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 4 })} €/kWh</div>`
          : d.m3 !== null ? `<div class="peak">${fmt(d.m3, 2)}<span>m³</span></div><div class="cost-l">volume relevé</div>` : ""}
        ${bits.length && price !== null ? `<div class="hero-p">${bits.join(" · ")}</div>` : d.temp !== null && price === null ? `<div class="hero-p">${fmt(d.temp, 1)} °C</div>` : ""}
      </div>
    </section>`;
  }

  _tiles(data) {
    const now = new Date();
    const price = this._price();
    const money = (kwh) => (price !== null && kwh !== null ? `≈ ${euro(kwh * price)}` : "");
    const same = (a, y, m) => a.date && a.date.getFullYear() === y && a.date.getMonth() === m;
    const curM = data.months.find((m) => same(m, now.getFullYear(), now.getMonth()));
    // mois en cours : la liste mensuelle, sinon la somme des jours du mois
    const mDays = data.days.filter((d) => same(d, now.getFullYear(), now.getMonth()) && d.kwh !== null);
    const cm = curM ? curM.kwh : mDays.length ? mDays.reduce((s, d) => s + d.kwh, 0) : null;
    const last = data.days.find((d) => d.kwh !== null);
    // même période l'an dernier (du 1er au même jour), d'après les relevés quotidiens ; sinon le mois complet
    const lyDays = last ? data.days.filter((d) => same(d, now.getFullYear() - 1, now.getMonth()) && d.date.getDate() <= last.date.getDate() && d.kwh !== null) : [];
    const cmLyFull = data.months.find((m) => same(m, now.getFullYear() - 1, now.getMonth()));
    const cmLyDate = lyDays.length && lyDays.length >= (last ? last.date.getDate() : 99) - 1 ? lyDays.reduce((s, d) => s + d.kwh, 0) : null;
    const proj = cm !== null && last && same(last, now.getFullYear(), now.getMonth()) && last.date.getDate() >= 3
      ? (cm / last.date.getDate()) * new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate() : null;
    const lmDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lm = data.months.find((m) => same(m, lmDate.getFullYear(), lmDate.getMonth()));
    const lmLy = data.months.find((m) => same(m, lmDate.getFullYear() - 1, lmDate.getMonth()));
    // dernière semaine complète (la semaine en cours n'est pas comparée à une semaine entière)
    const full = data.weeks.filter((w) => !last || !w.end || w.end <= last.date);
    const [w0, w1] = full;
    const y0 = data.years.find((y) => y.year === now.getFullYear()), y1 = data.years.find((y) => y.year === now.getFullYear() - 1);
    const month = (d) => d.toLocaleDateString("fr-FR", { month: "long" });
    const tile = (label, kwh, evo, notes) => `<div class="tile">
      <div class="tile-l">${cap(label)}</div><div class="tile-v">${fmt(kwh, 0)}<span>kWh</span></div>
      ${evo}${notes.filter(Boolean).length ? `<div class="tile-n">${notes.filter(Boolean).join("<br>")}</div>` : ""}</div>`;
    return `<section class="tiles">
      ${tile(`${month(now)} en cours`, cm, "", [money(cm), proj !== null ? `Projection : ${fmt(proj, 0)} kWh` : "", cmLyDate !== null ? `À date l'an dernier : ${fmt(cmLyDate, 0)} kWh` : cmLyFull ? `${cap(month(now))} ${now.getFullYear() - 1} : ${fmt(cmLyFull.kwh, 0)} kWh` : ""])}
      ${tile(month(lmDate), lm ? lm.kwh : null, this._evo(lm ? lm.kwh : null, lmLy ? lmLy.kwh : null, " sur un an"), [money(lm ? lm.kwh : null), lmLy ? `L'an dernier : ${fmt(lmLy.kwh, 0)} kWh` : ""])}
      ${tile(w0 ? `Semaine du ${w0.date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}` : "Semaine", w0 ? w0.kwh : null, this._evo(w0 ? w0.kwh : null, w1 ? w1.kwh : null, " sur la semaine d'avant"), [money(w0 ? w0.kwh : null)])}
      ${tile(`Année ${now.getFullYear()}`, y0 ? y0.kwh : null, "", [money(y0 ? y0.kwh : null), y1 ? `${now.getFullYear() - 1} : ${fmt(y1.kwh, 0)} kWh` : ""])}
    </section>`;
  }

  _chart(days) {
    const chrono = days.map((d, i) => ({ ...d, i })).reverse();
    const n = chrono.length;
    const max = Math.max(0.1, ...chrono.map((d) => d.kwh || 0)) * 1.08;
    const H = 100, slot = 100 / n, w = slot * 0.62;
    const bars = chrono.map((d, k) => {
      const x = k * slot + (slot - w) / 2;
      const sel = d.i === this._selected ? `<rect class="sel" x="${k * slot}" y="0" width="${slot}" height="${H}"/>` : "";
      const h = d.kwh !== null ? (d.kwh / max) * H : 0;
      const bar = d.kwh !== null ? `<rect class="gasb${GAS.est(d) ? " est" : ""}${d.stat ? " stat" : ""}" x="${x}" y="${H - h}" width="${w}" height="${h}"/>` : "";
      return `${sel}${bar}<rect class="hit" data-i="${d.i}" x="${k * slot}" y="0" width="${slot}" height="${H}"/>`;
    }).join("");
    const labels = chrono.map((d) => {
      const name = d.date ? d.date.toLocaleDateString("fr-FR", { weekday: n > 14 ? "narrow" : "short" }).replace(".", "") : "";
      return `<button class="day ${d.i === this._selected ? "on" : ""}" data-i="${d.i}"><span>${name}</span><b>${d.date ? d.date.getDate() : ""}</b></button>`;
    }).join("");
    const anyEst = chrono.some((d) => GAS.est(d));
    const nStat = chrono.filter((d) => d.stat).length;
    const c = this._config, want = c.days;
    const notes = [];
    if (nStat) {
      notes.push(`Les ${nStat} jours les plus anciens (barres claires) viennent des statistiques long terme de Home Assistant${c.statistic_id ? ` (${esc(c.statistic_id)})` : ""}.`
        + (c.statistic_id ? "" : " Elles sont datées du jour où Home Assistant a reçu les relevés GRDF, qui arrivent avec 1 à 3 jours de retard et parfois par paquets : ces barres peuvent être décalées ou irrégulières."));
    }
    if (want > n) {
      const why = c.statistics === false ? "complément par les statistiques désactivé"
        : this._statsError ? `statistiques indisponibles : ${esc(this._statsError)}` : this._stats ? "pas de statistiques plus anciennes" : "lecture des statistiques…";
      notes.push(`${want} jours demandés, ${n} disponibles : l'intégration home-assistant-gazpar ne garde que les 14 derniers relevés quotidiens dans ses attributs (${why}).`);
    }
    return `<section class="chart">
      <div class="chart-h"><span>${n} derniers ${nStat ? "jours" : "relevés"}</span><span class="legend"><i class="k-gas"></i>Consommation${anyEst ? '<i class="k-gas est"></i>Estimée' : ""}${nStat ? '<i class="k-gas stat"></i>Statistiques HA' : ""}</span></div>
      <svg viewBox="0 0 100 ${H}" preserveAspectRatio="none" role="img" aria-label="Consommation de gaz des ${n} derniers jours">${bars}</svg>
      <div class="days" style="grid-template-columns:repeat(${n},1fr)">${labels}</div>
      ${notes.map((t) => `<div class="gas-note">${t}</div>`).join("")}
    </section>`;
  }

  _detail(d) {
    if (!d || !d.date) return "";
    const price = this._price();
    const parts = [`<b>${fmt(d.kwh, 1)} kWh</b>`];
    if (d.m3 !== null) parts.push(`${fmt(d.m3, 2)} m³`);
    if (price !== null && d.kwh !== null) parts.push(`≈ ${euro(d.kwh * price)}`);
    if (d.temp !== null) parts.push(`${fmt(d.temp, 1)} °C`);
    const more = [d.start !== null && d.end !== null ? `Index ${fmt(d.start, 0)} → ${fmt(d.end, 0)} m³` : "", d.factor !== null ? `coefficient ${fmt(d.factor, 2)} kWh/m³` : "", d.type ? d.type.toLowerCase() : "",
      d.stat ? (this._config.statistic_id ? "statistiques long terme de Home Assistant" : "statistiques long terme de Home Assistant, datées à la réception des relevés GRDF") : ""].filter(Boolean);
    return `<section class="detail">
      <div class="detail-h"><span>${esc(longDay(d.date))}</span></div>
      <div class="detail-v">${parts.join('<span class="sep"></span>')}</div>
      ${more.length ? `<div class="detail-p">${esc(more.join(" · "))}</div>` : ""}
    </section>`;
  }

  _footer(days) {
    const last = days.find((d) => d.kwh !== null && d.date);
    const bits = [];
    if (last) bits.push(`Données GRDF jusqu'au ${last.date.toLocaleDateString("fr-FR")}`);
    bits.push("relevé quotidien du compteur Gazpar ; énergie = volume × coefficient de conversion (pouvoir calorifique du gaz)");
    return `<footer>${bits.join(", ")}.</footer>`;
  }
}

const GAS_STYLE = `<style>
ha-card.gas { --med-gas: #ff8f3d; --med-gas-core: #ffd25a; }
ha-card.gas.light { --med-gas: #d4630f; --med-gas-core: #e0a10a; }
.brand .flame { fill: var(--med-gas); } .brand .core { fill: var(--med-gas-core); }
.peak { font-size: 1.6rem; font-weight: 700; color: var(--med-gas); }
.peak span { font-size: .85rem; font-weight: 500; color: var(--med-muted); margin-left: 3px; }
.chart rect.gasb { fill: var(--med-gas); } .chart rect.gasb.est { opacity: .45; } .chart rect.gasb.stat { opacity: .6; fill: var(--med-gas-core); }
.legend .k-gas { background: var(--med-gas); } .legend .k-gas.est { opacity: .45; } .legend .k-gas.stat { opacity: .6; background: var(--med-gas-core); }
.gas-note { margin: 6px 4px 0; font-size: .75rem; color: var(--med-muted); }
.gas-err { margin: 10px 12px 0; padding: 8px 12px; border-radius: 12px; border: 1px solid var(--t-red); font-size: .8rem; }
.empty a { color: var(--med-accent, var(--med-blue)); }
</style>`;

/* --------------------------------------------------------- bouteille de gaz */

/** Bouteille de gaz (butane, propane) suivie par un tag NFC bipé à chaque changement :
 *  date d'installation (input_datetime), durée moyenne (capteur, ou calculée d'après le calendrier
 *  où chaque changement est noté), prix et capacité de la bouteille (nombres ou input_number). */
const BOTTLE_DEFAULTS = {
  title: "Bouteille de gaz",
  installed: "input_datetime.bouteille_gaz_installee_le",
  average: "sensor.bouteille_gaz_duree_moyenne",
  price: "input_number.bouteille_gaz_prix",
  capacity: "input_number.bouteille_gaz_capacite",
  calendar: "",
  calendar_summary: "Bouteille Gaz",
  label: "",
  history: 5,
  warn_days: 10,
  // mode manuel (issue #35) : bouton « Nouvelle bouteille » dans la carte, sans tag NFC ni automatisation
  manual: false,
  ask_price: true,
  min_days_between: 1,
  // aides du package docs/bouteille_gaz.yaml, mises à jour par le bouton si elles existent
  total_days: "input_number.bouteille_gaz_duree_totale",
  last_days: "input_number.bouteille_gaz_derniere_duree",
  finished: "counter.bouteille_gaz_terminees",
  theme: "v2",
  font_size: 100,
};

const BOTTLE = {
  /** Valeur d'une option : nombre écrit dans la carte, ou état d'une entité (input_number, sensor). */
  value(hass, v) {
    if (v === undefined || v === null || v === "") return null;
    if (typeof v === "number") return Number.isFinite(v) ? v : null;
    const s = String(v).trim();
    if (/^[a-z_]+\.[\w-]+$/.test(s)) return GAS.num(hass?.states?.[s]?.state);
    return GAS.num(s.replace(",", "."));
  },
  /** Date d'installation : attribut timestamp de l'input_datetime, sinon son état. */
  installed(hass, id) {
    const st = hass?.states?.[id];
    if (!st) return null;
    const ts = Number(st.attributes?.timestamp);
    if (Number.isFinite(ts) && ts > 0) return new Date(ts * 1000);
    const d = new Date(String(st.state).replace(" ", "T"));
    return Number.isNaN(d.getTime()) ? null : d;
  },
  /** Bouteilles d'après les changements notés au calendrier (du plus récent au plus ancien). */
  /** Prix noté dans la description d'un changement : « Prix : 32,50 € · … ». */
  priceOf(text) {
    const m = /prix\s*:\s*([\d\s]+(?:[.,]\d+)?)\s*€/i.exec(String(text || ""));
    return m ? GAS.num(m[1].replace(/\s/g, "").replace(",", ".")) : null;
  },
  bottles(changes, installed, now) {
    const dates = [...changes].sort((a, b) => a - b);
    // la date d'installation fait foi pour la bouteille en service
    if (installed && !dates.some((d) => Math.abs(d - installed) < 86400000)) dates.push(installed);
    dates.sort((a, b) => a - b);
    return dates.map((start, i) => {
      const end = dates[i + 1] || null;
      return { start, end, days: ((end || now) - start) / 86400000, current: !end };
    }).reverse();
  },
};

const BOTTLE_ICON = `<svg viewBox="0 0 32 32" aria-hidden="true"><path class="cyl" d="M12 3.5h8v3h-8z"/><path class="cyl" d="M10 8.5h12a3 3 0 0 1 3 3v15a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 7 26.5v-15a3 3 0 0 1 3-3z"/><path class="band" d="M7 15h18v3H7z"/></svg>`;

class ContentCardLinkyNewBouteille extends HTMLElement {
  static getConfigElement() {
    return document.createElement("content-card-linky-new-bouteille-editor");
  }

  static getStubConfig(hass) {
    const states = hass?.states || {};
    const installed = Object.keys(states).find((k) => k.startsWith("input_datetime.") && /bouteille|gaz|butane|propane/.test(k));
    return { installed: installed || BOTTLE_DEFAULTS.installed };
  }

  setConfig(config) {
    if (!config) throw new Error("Configuration de la carte manquante.");
    this._config = { ...BOTTLE_DEFAULTS, ...config, history: Number(config.history || BOTTLE_DEFAULTS.history) };
    this._sig = null;
    this._changes = null;
    this._fetched = 0;
    this._form = null;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (!this._wired) this._wire();
    this._render(true);
  }

  /** Entité existante d'une option (null si l'option est vide, un nombre, ou une entité absente). */
  _entity(v, domain) {
    return typeof v === "string" && v.startsWith(`${domain}.`) && this._hass?.states?.[v] ? v : null;
  }

  /** Date d'installation de la bouteille en service : l'input_datetime, sinon le dernier changement noté au calendrier. */
  _installedAt() {
    const c = this._config;
    const fromEntity = BOTTLE.installed(this._hass, c.installed);
    if (fromEntity) return fromEntity;
    const changes = this._changes || [];
    return changes.length ? new Date(Math.max(...changes.map((d) => d.getTime()))) : null;
  }

  /** Dernier prix connu : l'option price (input_number ou nombre), sinon le dernier noté au calendrier. */
  _lastPrice() {
    return BOTTLE.value(this._hass, this._config.price) ?? this._calPrice ?? null;
  }

  /** Clics et saisie du formulaire « Nouvelle bouteille », branchés une seule fois (le contenu est redessiné). */
  _wire() {
    this._wired = true;
    const root = this.shadowRoot;
    root.addEventListener("click", (ev) => {
      const act = ev.target.closest?.("[data-act]")?.dataset.act;
      if (act === "bottle") {
        this._form = this._form ? null : { price: "", error: "", busy: false };
        this._render(true);
      } else if (act === "bottle-cancel") {
        this._form = null;
        this._render(true);
      }
    });
    root.addEventListener("input", (ev) => {
      if (this._form && ev.target.closest?.("form.buy") && ev.target.name) this._form[ev.target.name] = ev.target.value;
    });
    root.addEventListener("submit", (ev) => {
      if (!ev.target.closest?.("form.buy")) return;
      ev.preventDefault();
      this._saveBottle();
    });
  }

  /** Jours depuis l'installation de la bouteille en service (null sans date). */
  _daysInService() {
    const inst = this._installedAt();
    return inst ? (Date.now() - inst.getTime()) / 86400000 : null;
  }

  /** Nouvelle bouteille : ce que fait l'automatisation du package, depuis la carte. Date d'installation,
   *  durée de la bouteille précédente (moyenne du package), prix, et événement au calendrier. Un second appui
   *  à moins de min_days_between jours est refusé (pas de double comptage). */
  async _saveBottle() {
    const f = this._form, c = this._config, hass = this._hass;
    if (!f || f.busy) return;
    const days = this._daysInService();
    const minDays = Math.max(0, Number(c.min_days_between) || 0);
    if (days !== null && days < minDays) {
      f.error = `Bouteille installée il y a moins de ${fmt(minDays, 0)} jour${minDays > 1 ? "s" : ""} : changement ignoré pour éviter un double comptage.`;
      this._render(true);
      return;
    }
    const typed = String(f.price || "").trim();
    const entered = typed ? GAS.num(typed.replace(/\s/g, "").replace(",", ".")) : null;
    if (typed && !(entered > 0)) {
      f.error = "Prix invalide : un nombre en euros, par exemple 32,50 (ou vide pour garder le dernier prix).";
      this._render(true);
      return;
    }
    const installed = this._entity(c.installed, "input_datetime");
    const calendar = this._entity(c.calendar, "calendar");
    if (!installed && !calendar) {
      f.error = "Rien à mettre à jour : indiquez dans l'éditeur un calendrier, ou la date d'installation (input_datetime).";
      this._render(true);
      return;
    }
    f.busy = true; f.error = ""; this._render(true);
    try {
      const now = new Date();
      const duree = days !== null ? Math.round(days * 10) / 10 : null;
      const price = entered ?? this._lastPrice();
      const priceEntity = this._entity(c.price, "input_number");
      if (entered !== null && priceEntity) await hass.callService("input_number", "set_value", { entity_id: priceEntity, value: entered });
      // durée de la bouteille précédente : aides du package (durée moyenne = total / nombre), si elles existent
      if (duree !== null) {
        const last = this._entity(c.last_days, "input_number");
        const total = this._entity(c.total_days, "input_number");
        const count = this._entity(c.finished, "counter");
        if (last) await hass.callService("input_number", "set_value", { entity_id: last, value: duree });
        if (total) await hass.callService("input_number", "set_value", { entity_id: total, value: Math.round(((GAS.num(hass.states[total].state) || 0) + duree) * 10) / 10 });
        if (count) await hass.callService("counter", "increment", { entity_id: count });
      }
      if (installed) await hass.callService("input_datetime", "set_datetime", { entity_id: installed, timestamp: Math.floor(now.getTime() / 1000) });
      if (calendar) {
        const pad = (n) => String(n).padStart(2, "0");
        const txt = (x) => `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())} ${pad(x.getHours())}:${pad(x.getMinutes())}:${pad(x.getSeconds())}`;
        const desc = [price !== null ? `Prix : ${price.toFixed(2).replace(".", ",")} €` : "", duree !== null ? `bouteille précédente : ${String(duree).replace(".", ",")} jours` : ""].filter(Boolean).join(" · ");
        await hass.callService("calendar", "create_event", {
          entity_id: calendar, summary: c.calendar_summary || BOTTLE_DEFAULTS.calendar_summary,
          ...(desc ? { description: desc } : {}),
          start_date_time: txt(now), end_date_time: txt(new Date(now.getTime() + 60000)),
        });
      }
      this._form = null;
      this._key = null;
      this._fetched = 0;
      this._loadCalendar();
    } catch (err) {
      f.busy = false;
      f.error = `Changement non noté : ${err?.message || err}`;
    }
    this._render(true);
  }

  /** Formulaire « Nouvelle bouteille » : prix facultatif (vide = dernier prix connu). */
  _bottleForm() {
    const f = this._form, c = this._config;
    if (!f) return "";
    const last = this._lastPrice();
    const days = this._daysInService();
    const minDays = Math.max(0, Number(c.min_days_between) || 0);
    const tooSoon = days !== null && days < minDays;
    return `<form class="buy">
      ${c.ask_price !== false ? `<div class="buy-g"><label>Prix de la recharge (€)<input name="price" type="text" inputmode="decimal" value="${esc(f.price)}"
        placeholder="${last !== null ? esc(last.toFixed(2).replace(".", ",")) : "facultatif"}" autocomplete="off"></label></div>
      <p class="buy-n">Vide : ${last !== null ? `dernier prix connu, ${euro(last)}` : "pas de prix noté"}.</p>` : ""}
      ${tooSoon ? "" : `<p class="buy-n">${days !== null ? `La bouteille en service depuis ${fmt(days, 0)} jour${days >= 2 ? "s" : ""} est comptée comme terminée aujourd'hui.` : "Première bouteille : la durée sera connue au prochain changement."}</p>`}
      ${tooSoon ? `<p class="err">Bouteille installée il y a moins de ${fmt(minDays, 0)} jour${minDays > 1 ? "s" : ""} : un nouvel appui serait compté deux fois.</p>` : ""}
      ${f.error ? `<p class="err">${esc(f.error)}</p>` : ""}
      <div class="buy-a"><button type="button" class="ghost" data-act="bottle-cancel">Annuler</button><button type="submit"${f.busy || tooSoon ? " disabled" : ""}>Nouvelle bouteille</button></div>
    </form>`;
  }

  set hass(hass) {
    this._hass = hass;
    this._loadCalendar();
    this._render(false);
  }

  getCardSize() {
    return 5;
  }

  /** Changements de bouteille notés au calendrier (lus toutes les 6 heures, ou après un nouveau bip). */
  async _loadCalendar() {
    const c = this._config;
    if (!c?.calendar || !this._hass?.callApi || this._loading) return;
    const inst = BOTTLE.installed(this._hass, c.installed);
    const key = inst ? inst.getTime() : 0;
    if (this._changes && this._key === key && Date.now() - this._fetched < 6 * 3600000) return;
    this._loading = true;
    try {
      const end = new Date(Date.now() + 86400000), start = new Date(end.getTime() - 6 * 365 * 86400000);
      const events = await this._hass.callApi("GET", `calendars/${c.calendar}?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`);
      const want = String(c.calendar_summary || "").trim().toLowerCase();
      const found = (Array.isArray(events) ? events : [])
        .filter((e) => String(e.summary || "").trim().toLowerCase() === want)
        .map((e) => ({ date: new Date(e.start?.dateTime || e.start?.date || e.start), price: BOTTLE.priceOf(e.description) }))
        .filter((e) => !Number.isNaN(e.date.getTime()))
        .sort((a, b) => a.date - b.date);
      this._changes = found.map((e) => e.date);
      // dernier prix noté au calendrier (mode manuel sans input_number de prix)
      this._calPrice = [...found].reverse().find((e) => e.price !== null)?.price ?? null;
      this._calError = null;
    } catch (err) {
      this._changes = [];
      this._calError = String(err?.body?.message || err?.message || err || "erreur");
    }
    this._fetched = Date.now();
    this._key = key;
    this._loading = false;
    this._render(true);
  }

  _render(force) {
    if (!this._config || !this._hass || !this.shadowRoot) return;
    const c = this._config, hass = this._hass;
    const ids = [c.installed, c.average, c.price, c.capacity].filter((x) => typeof x === "string" && x.includes("."));
    const sig = `${c.theme}|${hass.themes?.darkMode}|${ids.map((id) => hass.states?.[id]?.last_updated || "-").join("|")}|${this._fetched}|${Math.floor(Date.now() / 3600000)}`;
    // formulaire ouvert : pas de redessin pendant la saisie
    if (!force && (sig === this._sig || this._form)) return;
    this._sig = sig;
    const theme = themeClass(c.theme, hass);
    const now = new Date();
    const installed = this._installedAt();
    const open = `${STYLE}${GAS_STYLE}${BOTTLE_STYLE}<ha-card class="${theme} gas"${hcHpStyle(c)}>`;
    if (!installed && c.manual && c.calendar && this._changes === null && !this._calError) {
      this.shadowRoot.innerHTML = `${open}${this._header(null)}<div class="empty"><span>Lecture du calendrier…</span></div></ha-card>`;
      return;
    }
    if (!installed && c.manual) {
      this.shadowRoot.innerHTML = `${open}${this._header(null)}${this._bottleForm()}<div class="empty">
        <strong>Aucune bouteille notée pour l'instant</strong>
        <span>Touchez « Nouvelle bouteille » quand vous installez une bouteille : la carte note la date${c.calendar ? " et l'ajoute au calendrier" : ""}.</span>
        ${this._calError ? `<span>Calendrier illisible : ${esc(this._calError)}</span>` : ""}</div></ha-card>`;
      return;
    }
    if (!installed) {
      this.shadowRoot.innerHTML = `${STYLE}${GAS_STYLE}${BOTTLE_STYLE}<ha-card class="${theme} gas"${hcHpStyle(c)}><div class="empty">
        <strong>Date d'installation introuvable : ${esc(c.installed)}</strong>
        <span>La carte lit un <code>input_datetime</code> mis à jour à chaque changement de bouteille
        (par exemple par une automatisation déclenchée par un tag NFC).</span></div></ha-card>`;
      return;
    }
    const capacity = BOTTLE.value(hass, c.capacity) ?? 10;
    const price = this._lastPrice();
    const bottles = BOTTLE.bottles(this._changes || [], installed, now);
    const done = bottles.filter((b) => !b.current);
    // durée moyenne : capteur, sinon d'après le calendrier
    const avg = BOTTLE.value(hass, c.average) ?? (done.length ? done.reduce((s, b) => s + b.days, 0) / done.length : null);
    const days = (now - installed) / 86400000;
    const m = {
      days, avg, capacity, price, bottles, done,
      pct: avg ? Math.max(0, 1 - days / avg) : null,
      end: avg ? new Date(installed.getTime() + avg * 86400000) : null,
      left: avg ? Math.max(0, avg - days) : null,
      perDay: avg ? (capacity * 1000) / avg : null,
      perMonth: avg && price !== null ? (price / avg) * 30.44 : null,
    };
    this.shadowRoot.innerHTML = `${STYLE}${GAS_STYLE}${BOTTLE_STYLE}<ha-card class="${theme} gas"${hcHpStyle(c)}>
      ${this._header(installed)}${this._bottleForm()}${this._hero(m)}${this._tiles(m)}${this._history(m)}${this._footer(m)}</ha-card>`;
  }

  _header(installed) {
    const c = this._config;
    const sub = [c.label, installed ? `installée le ${installed.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}` : ""].filter(Boolean).join(" · ");
    const btn = c.manual ? `<button type="button" class="buy-btn${this._form ? " on" : ""}" data-act="bottle" aria-expanded="${!!this._form}">Nouvelle bouteille</button>` : "";
    return `<header><div class="brand">${BOTTLE_ICON}
      <div><div class="title">${esc(c.title || BOTTLE_DEFAULTS.title)}</div>${sub ? `<div class="sub">${esc(sub)}</div>` : ""}</div></div>${btn}</header>`;
  }

  _hero(m) {
    const warn = m.left !== null && m.left <= Number(this._config.warn_days || 0);
    const gauge = m.pct !== null
      ? `<div class="bt-gauge${warn ? " low" : ""}"><i style="width:${(m.pct * 100).toFixed(1)}%"></i></div>
         <div class="split-l"><span>≈ ${fmt(m.capacity * m.pct, 1)} kg restants sur ${fmt(m.capacity, 0)} kg</span><span>${fmt(m.pct * 100, 0)} %</span></div>`
      : `<div class="split wait">Estimation du gaz restant après le prochain changement de bouteille : il faut au moins une bouteille terminée pour connaître sa durée.</div>`;
    return `<section class="hero">
      <div>
        <div class="hero-l">En service depuis</div>
        <div class="hero-v">${fmt(m.days, 0)}<span>jours</span></div>
        ${m.avg ? (m.days > m.avg
          ? `<div class="evo up">au-delà de la moyenne (${fmt(m.avg, 0)} jours)</div>`
          : `<div class="hero-p">moyenne : ${fmt(m.avg, 0)} jours</div>`) : ""}
      </div>
      <div class="hero-r">
        ${m.left !== null
          ? `<div class="peak">${fmt(m.left, 0)}<span>jours</span></div><div class="cost-l">${warn ? "bientôt vide" : "restants environ"}</div>`
          : `<div class="peak">${fmt(m.capacity, 0)}<span>kg</span></div><div class="cost-l">capacité de la bouteille</div>`}
      </div>
      <div class="split">${gauge}</div>
    </section>`;
  }

  _tiles(m) {
    const later = "connue au prochain changement";
    const tile = (label, value, unit, notes) => `<div class="tile">
      <div class="tile-l">${label}</div><div class="tile-v">${value}${unit ? `<span>${unit}</span>` : ""}</div>
      ${notes.filter(Boolean).length ? `<div class="tile-n">${notes.filter(Boolean).join("<br>")}</div>` : ""}</div>`;
    const endTxt = m.end ? m.end.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }).replace(".", "") : "—";
    return `<section class="tiles">
      ${tile("Durée moyenne", m.avg ? fmt(m.avg, 0) : "—", m.avg ? "jours" : "", [m.done.length ? `sur ${m.done.length} bouteille${m.done.length > 1 ? "s" : ""}` : later])}
      ${tile("Fin estimée", esc(endTxt), "", [m.end ? (m.left > 0 ? `dans ${fmt(m.left, 0)} jours` : "dépassée : bouteille à changer ?") : later])}
      ${tile("Consommation", m.perDay !== null ? fmt(m.perDay, 0) : "—", m.perDay !== null ? "g/jour" : "", [m.perDay !== null ? `≈ ${fmt((m.perDay * 30.44) / 1000, 1)} kg par mois` : later])}
      ${m.perMonth !== null
        ? tile("Coût", euro(m.perMonth), "/mois", [`${euro(m.price)} la recharge`, `≈ ${euro(m.price / m.avg)} par jour, ${euro(m.perMonth * 12)} par an`])
        : tile("Recharge", m.price !== null ? euro(m.price) : "—", "", [m.price !== null ? "coût par mois " + later : "prix non renseigné"])}
    </section>`;
  }

  _history(m) {
    if (!this._config.calendar) return "";
    const rows = m.bottles.slice(0, this._config.history).map((b) => `<div class="bill">
      <span>${esc(b.start.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }).replace(".", ""))} → ${b.current ? "en service" : esc(b.end.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }).replace(".", ""))}</span>
      <b class="${b.current ? "now" : ""}">${fmt(b.days, 0)} jours</b></div>`).join("");
    return `<section class="bills"><div class="chart-h"><span>Bouteilles</span></div>${rows}${this._calError ? `<div class="gas-err">Calendrier illisible : ${esc(this._calError)}</div>` : ""}</section>`;
  }

  _footer(m) {
    return `<footer>${m.avg ? `Estimations d'après la durée moyenne${m.done.length ? ` de ${m.done.length} bouteille${m.done.length > 1 ? "s" : ""}` : ""}` : "Durée comptée depuis l'installation de la bouteille"} ; la consommation réelle varie avec l'usage.</footer>`;
  }
}

const BOTTLE_STYLE = `<style>
.brand .cyl { fill: var(--med-gas); } .brand .band { fill: var(--med-gas-core); }
.bt-gauge { height: 10px; border-radius: 6px; background: var(--med-line); overflow: hidden; margin-top: 4px; }
.bt-gauge i { display: block; height: 100%; border-radius: 6px; background: linear-gradient(90deg, var(--med-gas), var(--med-gas-core)); }
.bt-gauge.low i { background: var(--t-red); }
.bills { margin: 14px 12px 0; }
.bill { display: flex; justify-content: space-between; gap: 12px; padding: 8px 12px; border: 1px solid var(--med-line);
  border-radius: 10px; font-size: .85rem; margin-top: 6px; }
.bill span { color: var(--med-muted); }
.bill b.now { color: var(--med-gas); }
/* mode manuel : bouton « Nouvelle bouteille » et son formulaire */
.buy-btn { all: unset; cursor: pointer; padding: 6px 12px; border-radius: 999px; font-size: .8rem; font-weight: 600;
  border: 1px solid var(--med-line); background: var(--med-surface); color: var(--med-text); }
.buy-btn.on, .buy-btn:hover { border-color: var(--med-gas); }
.buy-btn:focus-visible { outline: 2px solid var(--med-gas); }
.buy { margin: 0 12px 8px; padding: 12px; border-radius: 14px; border: 1px solid var(--med-gas); background: var(--med-surface); }
.buy-g { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px 10px; }
.buy label { display: flex; flex-direction: column; gap: 4px; font-size: .75rem; color: var(--med-muted); min-width: 0; }
.buy input { font: inherit; font-size: .9rem; padding: 7px 9px; border-radius: 8px; border: 1px solid var(--med-line);
  background: var(--med-bg); color: var(--med-text); min-width: 0; width: 100%; box-sizing: border-box; }
.buy-n { margin: 8px 0 0; font-size: .72rem; color: var(--med-muted); }
.buy .err { margin: 8px 0 0; font-size: .78rem; color: var(--t-red); }
.buy-a { display: flex; justify-content: flex-end; gap: 8px; margin-top: 10px; }
.buy-a button { font: inherit; font-size: .85rem; font-weight: 600; padding: 7px 14px; border-radius: 8px; cursor: pointer;
  border: 1px solid var(--med-gas); background: var(--med-gas); color: #2a1500; }
.buy-a button.ghost { background: transparent; color: var(--med-text); border-color: var(--med-line); }
.buy-a button[disabled] { opacity: .5; cursor: default; }
</style>`;

/* ----------------------------------------------------- pleins (déménagée) */

/** La carte Pleins (bêtas 0.10.0) a déménagé dans sa propre carte, Budget carburant :
 *  un message la remplace, pour que les tableaux de bord qui l'utilisaient disent quoi faire. */
class ContentCardLinkyNewPleins extends HTMLElement {
  setConfig(config) {
    this._config = config || {};
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `${STYLE}<ha-card class="${themeClass(this._config.theme, this._hass)}"><div class="empty">
      <strong>La carte Pleins a déménagé</strong>
      <span>Elle s'appelle maintenant Budget carburant : installez-la depuis la Marketplace (ou HACS avant la 2026.11),
      dépôt Marlboro62/budget-carburant, puis remplacez ce type par <b>custom:budget-carburant-card</b>
      (mêmes options). Vos pleins notés au calendrier sont gardés.</span></div></ha-card>`;
  }

  set hass(hass) {
    this._hass = hass;
  }

  getCardSize() {
    return 2;
  }
}

/* ------------------------------------------------------------ mini Tempo */

const TEMPO_DEFAULTS = {
  tempo_today: "sensor.rte_tempo_today",
  tempo_tomorrow: "sensor.rte_tempo_tomorrow",
  tempo_info: "sensor.edf_tempo_info",
  show_remaining: true,
  theme: "v2",
};

class ContentCardLinkyNewTempo extends HTMLElement {
  static getConfigElement() {
    return document.createElement("content-card-linky-new-tempo-editor");
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    this._config = { ...TEMPO_DEFAULTS, ...(config || {}) };
    this._baseConfig = this._config;
    this._sig = null;
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._render(true);
  }

  set hass(hass) {
    this._hass = hass;
    if (this._baseConfig) this._config = withAliases(this._baseConfig, hass);
    this._render(false);
  }

  getCardSize() {
    return 1;
  }

  _state(id) {
    return id ? this._hass?.states?.[id] : undefined;
  }

  _render(force) {
    if (!this._config || !this._hass || !this.shadowRoot) return;
    const c = this._config;
    const ids = [c.tempo_today, c.tempo_tomorrow, ...TEMPO_INFO_IDS(c.tempo_info)];
    const sig = `${tempoNight()}|${c.theme}|${this._hass.themes?.darkMode}|` + ids.map((id) => this._state(id)?.last_updated || "-").join("|");
    if (!force && sig === this._sig) return;
    this._sig = sig;

    const pill = (entity, label) => {
      const st = this._state(entity);
      const t = TEMPO[st ? tempoKey(st.state) : ""];
      return `<div class="pill ${t ? t.cls : "t-none"}" title="${esc(entity)}">
        <span class="dot"></span><span class="pill-l">${tempoLabel(label, entity, st)}</span><span class="pill-v">${t ? t.label : "Non publié"}</span></div>`;
    };
    const info = TEMPO_INFO_IDS(c.tempo_info).map((id) => this._state(id)).find(Boolean);
    const left = c.show_remaining !== false ? MED.tempoLeft(info?.attributes) : null;
    const quotas = left
      ? `<div class="quotas" title="Jours Tempo restants dans la saison">${["blue", "white", "red"]
          .filter((k) => left[k])
          .map((k) => `<span class="quota ${TEMPO[k].cls}"><span class="dot"></span>${left[k].left}<small>/${left[k].quota}</small></span>`)
          .join("")}</div>`
      : "";
    this.shadowRoot.innerHTML = `${STYLE}${TEMPO_STYLE}<ha-card class="${themeClass(c.theme, this._hass)} mini">
      <div class="row">${pill(c.tempo_today, "Aujourd'hui")}${pill(c.tempo_tomorrow, "Demain")}${quotas}</div>
    </ha-card>`;
  }
}

const TEMPO_STYLE = `<style>
ha-card.mini { border-radius: 14px; }
.mini .row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 10px; padding: 10px 12px; }
.mini .quotas { padding: 0 0 0 4px; margin-left: auto; gap: 12px; }
@container (max-width: 360px) { .mini .quotas { margin-left: 0; } }
</style>`;

/* ------------------------------------------------------------------ style */

/** Règles des couleurs par couleur Tempo : sans réglage, elles retombent sur les couleurs HC / HP générales. */
const TEXT_DEFAULT = { hc: ["#8fb0f0", "#2f5fb8"], hp: ["#eaa070", "#b35619"] };
const TEMPO_CSS = TEMPO_KEYS.flatMap((t) =>
  ["hc", "hp"].map((k) => `
.chart rect.${k}.tb-${t} { fill: var(--med-${k}-${t}, var(--med-${k})); }
.split .bar .${k}.tb-${t}, .legend .k-${k}.tb-${t} { background: var(--med-${k}-${t}, var(--med-${k})); }
.split .k-${k}.tb-${t} { color: var(--med-${k}-${t}-text, var(--med-${k}-text, ${TEXT_DEFAULT[k][0]})); }
ha-card.light .split .k-${k}.tb-${t} { color: var(--med-${k}-${t}-text, var(--med-${k}-text, ${TEXT_DEFAULT[k][1]})); }`),
).join("");

const STYLE_BASE = `<style>
:host {
  --med-bg: #1a2434; --med-surface: #212d40; --med-line: #2f3d55;
  --med-text: #e7edf5; --med-muted: #8fa0b8;
  --med-green: #96d21f; --med-blue: #1d93e3;
  --med-hc: #4a7bd8; --med-hp: #d27333;
  --t-blue: #3f7ff0; --t-white: #e9eef4; --t-red: #ee4a4a;
  --med-up: #f08a4b; --med-down: #5fcf8a;
}
ha-card { background: var(--med-bg); color: var(--med-text); border: 1px solid var(--med-line);
  border-radius: 18px; overflow: hidden; font-variant-numeric: tabular-nums; container-type: inline-size; }
header { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 18px 8px; flex-wrap: wrap; }
.brand { display: flex; align-items: center; gap: 10px; }
.brand svg { width: 34px; height: 34px; fill: none; }
.brand .house { stroke: var(--med-green); stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round; }
.brand .bolt { fill: var(--med-accent, var(--med-blue)); }
.title { font-size: 1.15rem; font-weight: 700; letter-spacing: .2px; }
.sub { font-size: .78rem; color: var(--med-muted); }
.tempo { display: flex; gap: 8px; }
.pill { display: flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 999px;
  background: var(--med-surface); border: 1px solid var(--med-line); font-size: .78rem; }
.pill-l { color: var(--med-muted); }
.pill-v { font-weight: 600; }
.dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; background: var(--med-muted); flex: none; }
.t-blue .dot { background: var(--t-blue); } .t-white .dot { background: var(--t-white); } .t-red .dot { background: var(--t-red); }
.t-none .pill-v { color: var(--med-muted); font-weight: 400; }
.quotas { display: flex; align-items: center; gap: 14px; padding: 0 18px 10px; font-size: .82rem; }
.quota { display: inline-flex; align-items: center; gap: 5px; font-weight: 600; }
.quota small { color: var(--med-muted); font-weight: 400; }
.quota-l { color: var(--med-muted); }

.hero { margin: 4px 12px 0; padding: 16px; border-radius: 14px; background: var(--med-surface);
  border: 1px solid var(--med-line); display: grid; grid-template-columns: 1fr auto; gap: 6px 16px; }
.hero-l { color: var(--med-muted); font-size: .85rem; }
.day-nav { display: flex; align-items: center; gap: 6px; flex-wrap: nowrap; min-width: 0; }
.day-nav .hero-l { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.nav-btn { flex: none; border: 1px solid var(--med-line); background: var(--med-surface); color: var(--med-text); border-radius: 999px;
  min-width: 30px; height: 28px; padding: 0 9px; font: inherit; font-size: .95rem; line-height: 1; cursor: pointer; }
.nav-btn:hover:not([disabled]), .nav-btn:focus-visible { border-color: var(--med-blue); outline: none; }
.nav-btn[disabled] { opacity: .35; cursor: default; }
.nav-btn.nav-last { font-size: .72rem; color: var(--med-blue); padding: 0 8px; }
.hero-v { font-size: 2.4rem; font-weight: 700; line-height: 1.1; }
.hero-v span, .tile-v span { font-size: .9rem; font-weight: 500; color: var(--med-muted); margin-left: 4px; }
.hero-r { text-align: right; align-self: center; }
.cost { font-size: 1.6rem; font-weight: 700; color: var(--med-green); }
.cost.none { color: var(--med-muted); }
.cost.est { color: var(--med-text); opacity: .85; }
.hero-p { font-size: .75rem; color: var(--med-muted); margin-top: 6px; }
.now { grid-column: 1 / -1; font-size: .85rem; color: var(--med-muted); }
.now:empty { display: none; }
.now b { white-space: nowrap; color: var(--med-text); font-weight: 700; }
.now-d { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: var(--med-green); margin-right: 6px; vertical-align: middle; }
.now-p { margin-left: 8px; white-space: nowrap; }
.now-p.high { color: var(--med-up); font-weight: 600; }
.cost-l { font-size: .75rem; color: var(--med-muted); max-width: 160px; }
.evo { font-size: .8rem; font-weight: 600; margin-top: 2px; }
.evo.up { color: var(--med-up); } .evo.down { color: var(--med-down); }
.split { grid-column: 1 / -1; margin-top: 6px; }
.split.wait { font-size: .8rem; color: var(--med-muted); border-top: 1px dashed var(--med-line); padding-top: 8px; }
.bar { display: flex; height: 8px; border-radius: 6px; overflow: hidden; background: var(--med-line); }
.bar i { display: block; } .bar .hc { background: var(--med-hc); } .bar .hp { background: var(--med-hp); }
.split-l { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 2px 12px; font-size: .78rem; margin-top: 6px; }
.split-l > span:last-child { margin-left: auto; text-align: right; }
.k-hc { color: var(--med-hc-text, #8fb0f0); } .k-hp { color: var(--med-hp-text, #eaa070); }

.tiles { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin: 10px 12px 0; }
@container (min-width: 620px) { .tiles { grid-template-columns: repeat(4, 1fr); } }
@container (min-width: 620px) { .tiles.six { grid-template-columns: repeat(3, 1fr); } }
.tile { padding: 12px; border-radius: 12px; border: 1px solid var(--med-line); }
.tile-l { font-size: .78rem; color: var(--med-muted); }
.tile-v { font-size: 1.35rem; font-weight: 700; margin-top: 2px; }
.tile-n { font-size: .72rem; color: var(--med-muted); margin-top: 4px; }

.chart { margin: 14px 12px 0; }
.chart-h { display: flex; justify-content: space-between; font-size: .82rem; color: var(--med-muted); margin: 0 4px 6px; }
.legend { display: flex; align-items: center; gap: 6px; }
.legend i { width: 10px; height: 10px; border-radius: 3px; display: inline-block; margin-left: 6px; }
.legend .k-hc { background: var(--med-hc); } .legend .k-hp { background: var(--med-hp); }
.chart-h { flex-wrap: wrap; row-gap: 4px; }
.chart-h > span:first-child, .legend .legend-t { white-space: nowrap; }
.legend .legend-t { margin-right: 2px; }
.legend i.pair { margin-left: 2px; }
${TEMPO_CSS}
.chart svg { width: 100%; height: 130px; display: block; }
.chart rect.hc { fill: var(--med-hc); } .chart rect.hp { fill: var(--med-hp); }
.chart rect.partial { fill: var(--med-muted); opacity: .35; }
.chart rect.base { fill: var(--med-base, var(--med-hc)); }
.legend .k-base { background: var(--med-base, var(--med-hc)); }
.chart g.est { opacity: .45; }
.chart rect.sel { fill: rgba(255,255,255,.06); }
.chart rect.hit { fill: transparent; cursor: pointer; }
.days { display: grid; margin-top: 4px; }
.day { all: unset; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 1px;
  padding: 4px 0; border-radius: 8px; font-size: .68rem; color: var(--med-muted); text-transform: capitalize; }
.day b { color: var(--med-text); font-size: .78rem; }
.day .dot { width: 6px; height: 6px; margin-top: 2px; }
.day.on { background: var(--med-surface); }
.day:focus-visible { outline: 2px solid var(--med-accent, var(--med-blue)); }

.detail { margin: 8px 12px 0; padding: 10px 12px; border-radius: 12px; background: var(--med-surface); border: 1px solid var(--med-line); }
.detail-h { display: flex; align-items: center; gap: 8px; font-size: .8rem; color: var(--med-muted); }
.tag { padding: 1px 8px; border-radius: 999px; font-size: .72rem; font-weight: 700; color: #0f1724; }
.tag.t-blue { background: var(--t-blue); color: #fff; } .tag.t-white { background: var(--t-white); } .tag.t-red { background: var(--t-red); color: #fff; }
.detail-v { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; margin-top: 4px; font-size: .9rem; }
.sep { width: 1px; height: 12px; background: var(--med-line); }
.detail-p { font-size: .78rem; color: var(--med-muted); margin-top: 4px; }
.warn { color: var(--t-red); font-style: normal; font-weight: 600; }

.power { margin: 10px 12px 0; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--med-line); }
.power.is-over { border-color: var(--t-red); }
.power-t { display: flex; justify-content: space-between; font-size: .85rem; }
.gauge { height: 6px; border-radius: 6px; background: var(--med-line); margin: 8px 0 6px; overflow: hidden; }
.gauge i { display: block; height: 100%; background: linear-gradient(90deg, var(--med-green), var(--med-accent, var(--med-blue))); }
.is-over .gauge i { background: var(--t-red); }
.power-n { font-size: .75rem; color: var(--med-muted); }

.fold { margin: 10px 12px 0; }
.fold-h { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 10px; border: 1px solid var(--med-line); border-radius: 10px;
  background: transparent; color: var(--med-muted); font: inherit; font-size: .78rem; cursor: pointer; text-align: left; }
.fold-h:hover, .fold-h:focus-visible { border-color: var(--med-blue); color: var(--med-text); outline: none; }
.fold-h em { margin-left: auto; font-style: normal; font-weight: 700; color: var(--med-text); }
.fold-c { display: inline-block; transition: transform .15s; font-size: 1.1em; line-height: 1; }
.fold.open .fold-c { transform: rotate(90deg); }
@media (prefers-reduced-motion: reduce) { .fold-c { transition: none; } }
.eco { margin: 10px 12px 0; padding: 8px 12px; border-radius: 12px; border: 1px solid var(--med-line); font-size: .82rem; display: grid; gap: 8px; }
.eco-t { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.eco-l { color: var(--med-muted); }
.eco-k { display: inline-flex; align-items: center; gap: 5px; font-size: .7rem; color: var(--med-muted); }
.eco-k i { width: 10px; height: 10px; border-radius: 3px; display: inline-block; }
.eco-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 10px; align-items: center; padding: 6px 8px; border-radius: 10px; border: 1px solid var(--med-line); }
.eco-d { color: var(--med-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.eco-d small { font-size: .72rem; opacity: .8; }
.eco-v { display: inline-flex; align-items: center; gap: 6px; font-weight: 600; text-align: right; }
.eco-n, .eco-hours, .eco-hl { grid-column: 1 / -1; }
.eco-n { font-size: .74rem; color: var(--med-muted); }
.eco-row.e-ok .dot { background: var(--med-down); }
.eco-row.e-warn { border-color: #f0a33a; } .eco-row.e-warn .dot { background: #f0a33a; }
.eco-row.e-alert { border-color: var(--t-red); } .eco-row.e-alert .dot { background: var(--t-red); }
.eco-row.e-none .eco-v { color: var(--med-muted); font-weight: 400; }
.eco-hours { display: grid; grid-template-columns: repeat(24, 1fr); gap: 2px; margin-top: 2px; }
.eco-h { height: 8px; border-radius: 2px; background: var(--med-line); }
.eco-h.g { background: var(--med-down); } .eco-h.z, .eco-k i.z { background: #0f9d58; box-shadow: inset 0 0 0 1px rgba(255,255,255,.35); }
.eco-h.o { background: #f0a33a; } .eco-h.r { background: var(--t-red); }
.eco-h.now { outline: 2px solid var(--med-text); outline-offset: 1px; }
.eco-hl { display: flex; justify-content: space-between; font-size: .62rem; color: var(--med-muted); }
footer { padding: 10px 18px 14px; font-size: .7rem; color: var(--med-muted); }
.empty { padding: 18px; display: flex; flex-direction: column; gap: 6px; font-size: .9rem; }
.empty span { color: var(--med-muted); }
/* Thème Home Assistant : fond, textes et bordures suivent le thème clair ou sombre */
ha-card.th-ha {
  /* accent (icônes, onglets, sélections, contours) : couleur principale du thème ; les bleus porteurs de sens restent bleus */
  --med-accent: var(--primary-color, #1d93e3);
  --med-on-accent: var(--text-primary-color, #fff);
  --med-bg: var(--ha-card-background, var(--card-background-color, #fff));
  --med-surface: color-mix(in srgb, var(--primary-text-color, #000) 5%, transparent);
  --med-line: var(--divider-color, rgba(127, 127, 127, .25));
  --med-text: var(--primary-text-color, #1f2937);
  --med-muted: var(--secondary-text-color, #6b7280);
  border-radius: var(--ha-card-border-radius, 12px);
  border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
}
ha-card.th-ha.light { --med-green: #4c8a0b; --med-up: #c2560f; --med-down: #1d8a4b; }
/* Style MyElectricalData en version claire (theme: auto quand Home Assistant est en mode clair) */
ha-card.th-v2.light {
  --med-bg: #ffffff; --med-surface: #f2f5f9; --med-line: #dbe2ec;
  --med-text: #1a2434; --med-muted: #5b6b82;
  --med-green: #4c8a0b; --med-blue: #1673b8; --med-up: #c2560f; --med-down: #1d8a4b;
  box-shadow: 0 1px 3px rgba(26, 36, 52, .08);
}
ha-card.light .k-hc { color: var(--med-hc-text, #2f5fb8); }
ha-card.light .k-hp { color: var(--med-hp-text, #b35619); }
ha-card.light .t-white .dot, ha-card.light .tag.t-white { box-shadow: inset 0 0 0 1px #aab3c0; }
ha-card.light .chart rect.sel { fill: rgba(0, 0, 0, .05); }
ha-card.light .tag.t-white { color: #1f2937; }
@media (max-width: 420px) { .hero-v { font-size: 2rem; } .tempo { width: 100%; } }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
.tiles.h3 { grid-template-columns: repeat(3, 1fr); grid-template-rows: repeat(2, auto); grid-auto-flow: column; }
.tiles.h3 .tile { padding: 8px 10px; min-width: 0; }
@container (max-width: 420px) { .tiles.h3 .tile-v { font-size: 1.1rem; } .tiles.h3 .tile-n { font-size: .66rem; } }
</style>`;
// Variable --fs (réglage « taille de la police ») : sans réglage elle vaut 1 et rien ne change.
const STYLE = STYLE_BASE.replace(/(-?\d*\.?\d+)rem/g, "calc($1rem * var(--fs, 1))");

/* ----------------------------------------------------------------- éditeur */

const SCHEMA = [
  { name: "entity", required: true, selector: { entity: { domain: "sensor" } } },
  { name: "title", selector: { text: {} } },
  {
    name: "days",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "7", label: "7 jours" },
          { value: "14", label: "14 jours" },
          { value: "31", label: "31 jours" },
        ],
      },
    },
  },
  { name: "subscribed_power", selector: { number: { min: 3, max: 36, step: 3, mode: "box", unit_of_measurement: "kVA" } } },
  // Prix de son contrat, quand ils ne sont pas dans MyElectricalData (facultatifs)
  { name: "subscription_price", selector: { number: { min: 0, max: 200, step: 0.01, mode: "box", unit_of_measurement: "€/mois" } } },
  { name: "hc_price", selector: { number: { min: 0, max: 2, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  { name: "hp_price", selector: { number: { min: 0, max: 2, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  { name: "base_price", selector: { number: { min: 0, max: 2, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  {
    name: "theme",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "v2", label: "Style MyElectricalData (bleu nuit)" },
          { value: "auto", label: "Style MyElectricalData, clair ou sombre selon Home Assistant" },
          { value: "ha", label: "Thème Home Assistant (clair ou sombre)" },
        ],
      },
    },
  },
  { name: "show_cost", selector: { boolean: {} } },
  { name: "show_hc_hp_cost", selector: { boolean: {} } },
  { name: "show_pdl", selector: { boolean: {} } },
  { name: "show_tempo", selector: { boolean: {} } },
  { name: "show_ecowatt", selector: { boolean: {} } },
  { name: "show_week", selector: { boolean: {} } },
  { name: "tiles_horizontal", selector: { boolean: {} } },
  { name: "show_power", selector: { boolean: {} } },
  { name: "foldable", selector: { boolean: {} } },
  { name: "tiles_open", selector: { boolean: {} } },
  { name: "chart_open", selector: { boolean: {} } },
  { name: "power_open", selector: { boolean: {} } },
  { name: "ecowatt_open", selector: { boolean: {} } },
  { name: "font_size", selector: { number: { min: 70, max: 150, step: 5, mode: "slider", unit_of_measurement: "%" } } },
  { name: "tempo_today", selector: { entity: { domain: "sensor" } } },
  { name: "tempo_tomorrow", selector: { entity: { domain: "sensor" } } },
  { name: "tempo_info", selector: { entity: { domain: "sensor" } } },
  { name: "ecowatt", selector: { entity: { domain: "sensor" } } },
  { name: "show_ecowatt_days", selector: { boolean: {} } },
  { name: "ecowatt_j1", selector: { entity: { domain: "sensor" } } },
  { name: "ecowatt_j2", selector: { entity: { domain: "sensor" } } },
  { name: "show_ecowatt_hours", selector: { boolean: {} } },
  { name: "price_prefix", selector: { text: {} } },
  { name: "show_today", selector: { boolean: {} } },
  { name: "today", selector: { entity: { domain: "sensor" } } },
  { name: "show_power_now", selector: { boolean: {} } },
  { name: "power_now", selector: { entity: { domain: "sensor" } } },
];

const LABELS = {
  entity: "Consommation (sensor.linky_<pdl>_consumption)",
  title: "Titre",
  days: "Historique affiché",
  subscribed_power: "Puissance souscrite (kVA du compteur)",
  subscription_price: "Abonnement mensuel TTC (facultatif : ajouté au coût, au prorata des jours)",
  theme: "Couleurs de la carte",
  show_cost: "Afficher les coûts estimés",
  show_hc_hp_cost: "Afficher le coût des heures creuses et des heures pleines (avec le détail HC/HP)",
  show_pdl: "Afficher le numéro de PDL",
  show_tempo: "Afficher Tempo (couleurs d'aujourd'hui et de demain, jours restants, pastilles du graphique, coût aux prix Tempo) : à couper sans contrat Tempo",
  show_ecowatt: "Afficher EcoWatt",
  show_week: "Afficher la semaine en cours et la semaine dernière",
  tiles_horizontal: "Cases en 3 colonnes (avec la semaine)",
  show_power: "Afficher la puissance maximale sur la période",
  foldable: "Blocs rabattables d'un clic (cases, graphique, puissance, EcoWatt) ; le choix est retenu par le navigateur",
  tiles_open: "Blocs rabattables : cases (semaine, mois, année) ouvertes au départ",
  chart_open: "Blocs rabattables : graphique des derniers jours ouvert au départ",
  power_open: "Blocs rabattables : puissance maximale ouverte au départ",
  ecowatt_open: "Blocs rabattables : EcoWatt ouvert au départ",
  font_size: "Taille de la police (100 % = taille d'origine)",
  tempo_today: "Tempo aujourd'hui",
  tempo_tomorrow: "Tempo demain",
  tempo_info: "Tempo, jours restants",
  ecowatt: "EcoWatt aujourd'hui (masqué si indisponible)",
  show_ecowatt_days: "Afficher aussi EcoWatt demain et après-demain",
  ecowatt_j1: "EcoWatt demain (J+1) : vide, trouvé automatiquement",
  ecowatt_j2: "EcoWatt après-demain (J+2) : vide, trouvé automatiquement",
  show_ecowatt_hours: "Afficher la frise EcoWatt heure par heure",
  price_prefix: "Préfixe des capteurs de prix Tempo",
  show_today: "Afficher la journée en cours (app Linky TIC)",
  today: "Consommation d'aujourd'hui, en direct : vide, trouvée automatiquement (sensor.tic_linky_<pdl>_today)",
  show_power_now: "Afficher la puissance instantanée",
  power_now: "Puissance instantanée, en VA ou en W : vide, trouvée automatiquement (Linky TIC avec export MQTT)",
  hc_price: "Prix du kWh en heures creuses, TTC (facultatif : remplace celui de l'offre)",
  hp_price: "Prix du kWh en heures pleines, TTC (facultatif : remplace celui de l'offre)",
  base_price: "Prix du kWh, option Base, TTC (facultatif)",
};

const DAYS_SELECT = SCHEMA.find((s) => s.name === "days");
const THEME_SELECT = SCHEMA.find((s) => s.name === "theme");

const PROD_SCHEMA = [
  {
    name: "mode",
    required: true,
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "production", label: "Production" },
          { value: "bilan", label: "Bilan des échanges avec le réseau (injecté / soutiré)" },
        ],
      },
    },
  },
  { name: "entity", required: true, selector: { entity: { domain: "sensor" } } },
  { name: "consumption_entity", selector: { entity: { domain: "sensor" } } },
  { name: "title", selector: { text: {} } },
  DAYS_SELECT,
  { name: "sale_price", selector: { number: { min: 0, max: 1, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  THEME_SELECT,
  { name: "show_pdl", selector: { boolean: {} } },
];

const PROD_LABELS = {
  mode: "Affichage",
  entity: "Production (sensor.linky_<pdl>_production)",
  consumption_entity: "Consommation, pour le mode bilan (sensor.linky_<pdl>_consumption)",
  title: "Titre (par défaut : Production ou Bilan réseau)",
  days: "Historique affiché",
  sale_price: "Prix de rachat, pour estimer le revenu (mode production, facultatif)",
  theme: "Couleurs de la carte",
  show_pdl: "Afficher le numéro de PDL",
};

/** Éditeur visuel commun aux deux cartes : seuls le schéma, les libellés et les valeurs par défaut changent. */
/** Roue de couleurs de l'éditeur, comme celle des lumières de Home Assistant :
 *  teinte autour du cercle, couleur plus pâle vers le centre, curseur de luminosité,
 *  champ du code couleur et retour à la couleur par défaut. */
const WHEEL_STYLE = `<style>
.med-colors { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-top: 16px; }
.med-colors[hidden] { display: none; }
.med-color { border: 1px solid var(--divider-color, #e0e0e0); border-radius: 12px; padding: 12px; min-width: 0; }
.med-color-t { font-weight: 500; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; }
.med-color-t i { width: 18px; height: 18px; border-radius: 50%; border: 1px solid var(--divider-color, #ccc); flex: none; }
.med-wheel { position: relative; width: 180px; max-width: 100%; aspect-ratio: 1; margin: 0 auto; border-radius: 50%;
  touch-action: none; cursor: crosshair;
  background: radial-gradient(circle closest-side, #fff, rgba(255, 255, 255, 0)),
    conic-gradient(from 90deg, red, yellow, lime, cyan, blue, magenta, red); }
.med-wheel .shade { position: absolute; inset: 0; border-radius: 50%; background: #000; pointer-events: none; }
.med-wheel .dot { position: absolute; width: 18px; height: 18px; margin: -11px 0 0 -11px; border-radius: 50%;
  border: 2px solid #fff; box-shadow: 0 0 0 1px rgba(0, 0, 0, .5), 0 1px 4px rgba(0, 0, 0, .4); pointer-events: none; }
.med-color label { display: flex; align-items: center; gap: 8px; margin-top: 10px; font-size: .9rem; }
.med-color input[type=range] { flex: 1; min-width: 0; width: 100%; accent-color: var(--primary-color, #03a9f4); }
.med-color-r { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
.med-color-r input[type=text] { flex: 1; min-width: 0; font: inherit; padding: 6px 8px; border-radius: 6px;
  border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: var(--primary-text-color, #000); }
.med-color-r button { font: inherit; font-size: .85rem; padding: 6px 10px; border-radius: 6px; cursor: pointer;
  border: 1px solid var(--divider-color, #ccc); background: transparent; color: var(--primary-color, #03a9f4); }
.med-color small { display: block; margin-top: 6px; color: var(--secondary-text-color, #666); }
.med-tempo-t { display: flex; align-items: center; gap: 8px; margin-top: 16px; font-weight: 500; cursor: pointer; }
.med-small { grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; margin-top: 10px; }
.med-small .med-color { padding: 10px; }
.med-small .med-wheel { width: 120px; }
/* Colonnes étroites : luminosité sous son libellé, code et bouton l'un sous l'autre */
.med-small .med-color label { flex-direction: column; align-items: stretch; gap: 4px; font-size: .8rem; }
.med-small .med-color-r { flex-wrap: wrap; }
.med-small .med-color-r input[type=text], .med-small .med-color-r button { flex: 1 1 100%; }
.med-small .med-color-r button { padding: 6px 8px; }
</style>`;

function makeEditor(schema, labels, defaults, colors = []) {
  const hasDays = schema.some((s) => s.name === "days");
  return class extends HTMLElement {
    setConfig(config) {
      this._config = { ...config };
      this._draw();
    }

    set hass(hass) {
      this._hass = hass;
      if (this._form) this._form.hass = hass;
      else this._draw();
    }

    _draw() {
      if (!this._hass || !this._config) return;
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.computeLabel = (s) => labels[s.name] || s.name;
        this._form.addEventListener("value-changed", (ev) => {
          const v = { ...ev.detail.value };
          if (hasDays && v.days !== undefined) v.days = Number(v.days);
          // Les couleurs se règlent avec les roues, hors du formulaire : garder la valeur en cours
          for (const c of colors) {
            if (this._config[c.key] !== undefined) v[c.key] = this._config[c.key];
            else delete v[c.key];
          }
          this._config = v;
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: v }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      this._form.hass = this._hass;
      this._form.schema = schema;
      this._form.data = hasDays
        ? { ...defaults, ...this._config, days: String(this._config.days || defaults.days) }
        : { ...defaults, ...this._config };
      if (colors.length) this._drawColors();
    }

    _emit() {
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
    }

    /** Enregistre une couleur (null : retour à la couleur par défaut, l'option disparaît du YAML). */
    _setColor(key, hex) {
      const v = { ...this._config };
      if (hex) v[key] = hex;
      else delete v[key];
      this._config = v;
      // Les roues Tempo non réglées suivent les couleurs HC / HP générales : tout repeindre
      for (const c of colors) this._paintColor(c.key);
      this._emit();
    }

    /** Couleur affichée quand l'option n'est pas réglée : la sienne par défaut, ou celle de l'option de repli. */
    _fallbackHex(c) {
      if (!c.fallback) return c.def;
      const base = colors.find((x) => x.key === c.fallback);
      return toHex(this._config[c.fallback]) || base.def;
    }

    _drawColors() {
      if (!this._colors) {
        const block = (c) => {
          const small = c.group === "tempo";
          const def = c.fallback ? `couleur ${c.key.slice(0, 2).toUpperCase()} ci-dessus` : c.def;
          return `
          <div class="med-color" data-key="${c.key}">
            <div class="med-color-t"><i></i>${esc(c.label)}</div>
            <div class="med-wheel"><div class="shade"></div><div class="dot"></div></div>
            <label>Luminosité <input type="range" min="10" max="100" step="1"></label>
            <div class="med-color-r"><input type="text" spellcheck="false" aria-label="Code couleur">
              <button type="button">${small ? "Par défaut" : "Couleur par défaut"}</button></div>
            <small>Par défaut : ${def}</small>
          </div>`;
        };
        const main = colors.filter((c) => !c.group);
        const tempo = colors.filter((c) => c.group === "tempo");
        this._colors = document.createElement("div");
        this._colors.innerHTML = WHEEL_STYLE + `<div class="med-colors">${main.map(block).join("")}</div>${
          tempo.length
            ? `<label class="med-tempo-t"><input type="checkbox"> Couleurs selon la couleur Tempo du jour (6 roues)</label>
               <div class="med-colors med-small" hidden>${tempo.map(block).join("")}</div>`
            : ""}`;
        this.appendChild(this._colors);
        for (const c of colors) this._bindColor(c);
        const toggle = this._colors.querySelector(".med-tempo-t input");
        if (toggle) {
          const grid = this._colors.querySelector(".med-small");
          toggle.checked = tempo.some((c) => this._config[c.key] !== undefined);
          grid.hidden = !toggle.checked;
          toggle.addEventListener("change", () => {
            grid.hidden = !toggle.checked;
            // Décocher retire les six couleurs Tempo : la carte reprend les couleurs HC / HP générales
            if (!toggle.checked && tempo.some((c) => this._config[c.key] !== undefined)) {
              const v = { ...this._config };
              for (const c of tempo) delete v[c.key];
              this._config = v;
              for (const c of colors) this._paintColor(c.key);
              this._emit();
            }
          });
        }
      }
      for (const c of colors) this._paintColor(c.key);
    }

    _bindColor(c) {
      const box = this._colors.querySelector(`[data-key="${c.key}"]`);
      const wheel = box.querySelector(".med-wheel");
      const range = box.querySelector("input[type=range]");
      const text = box.querySelector("input[type=text]");
      const current = () => hexToHsv(toHex(this._config[c.key]) || this._fallbackHex(c));
      const pick = (ev) => {
        const r = wheel.getBoundingClientRect();
        const dx = ev.clientX - (r.left + r.width / 2), dy = ev.clientY - (r.top + r.height / 2);
        const h = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
        const sat = Math.min(1, Math.hypot(dx, dy) / (r.width / 2));
        this._setColor(c.key, hsvToHex(h, sat, current().v || 1));
      };
      wheel.addEventListener("pointerdown", (ev) => {
        wheel.setPointerCapture(ev.pointerId);
        this._dragging = c.key;
        pick(ev);
      });
      wheel.addEventListener("pointermove", (ev) => { if (this._dragging === c.key) pick(ev); });
      const stop = () => { this._dragging = null; };
      wheel.addEventListener("pointerup", stop);
      wheel.addEventListener("pointercancel", stop);
      range.addEventListener("input", () => {
        const { h, s } = current();
        this._setColor(c.key, hsvToHex(h, s, Number(range.value) / 100));
      });
      text.addEventListener("change", () => {
        const v = text.value.trim();
        if (!v) return this._setColor(c.key, null);
        const hex = toHex(v.startsWith("#") ? v : `#${v}`) || toHex(v);
        if (hex) this._setColor(c.key, hex);
        else this._paintColor(c.key);
      });
      box.querySelector("button").addEventListener("click", () => this._setColor(c.key, null));
    }

    _paintColor(key) {
      const c = colors.find((x) => x.key === key);
      const box = this._colors?.querySelector(`[data-key="${key}"]`);
      if (!c || !box) return;
      const chosen = toHex(this._config[key]);
      const hex = chosen || this._fallbackHex(c);
      const { h, s, v } = hexToHsv(hex);
      const dot = box.querySelector(".dot");
      const rad = (h * Math.PI) / 180;
      dot.style.left = `${50 + 50 * s * Math.cos(rad)}%`;
      dot.style.top = `${50 + 50 * s * Math.sin(rad)}%`;
      dot.style.background = hex;
      box.querySelector(".shade").style.opacity = String(1 - v);
      box.querySelector(".med-color-t i").style.background = hex;
      const range = box.querySelector("input[type=range]");
      if (document.activeElement !== range && this._dragging !== key) range.value = String(Math.round(v * 100));
      const text = box.querySelector("input[type=text]");
      const raw = this._config[key];
      if (document.activeElement !== text) text.value = raw === undefined ? "" : typeof raw === "string" ? raw : chosen || "";
      text.placeholder = this._fallbackHex(c);
    }
  };
}

const ContentCardLinkyNewEditor = makeEditor(SCHEMA, LABELS, DEFAULTS, HC_HP_COLORS);
const ContentCardLinkyNewProductionEditor = makeEditor(PROD_SCHEMA, PROD_LABELS, PROD_DEFAULTS);

const TEMPO_SCHEMA = [
  { name: "tempo_today", selector: { entity: { domain: "sensor" } } },
  { name: "tempo_tomorrow", selector: { entity: { domain: "sensor" } } },
  { name: "tempo_info", selector: { entity: { domain: "sensor" } } },
  { name: "show_remaining", selector: { boolean: {} } },
  THEME_SELECT,
];
const TEMPO_LABELS = {
  tempo_today: "Tempo aujourd'hui",
  tempo_tomorrow: "Tempo demain",
  tempo_info: "Tempo, jours restants",
  show_remaining: "Afficher les jours restants",
  theme: "Couleurs de la carte",
};
const ContentCardLinkyNewTempoEditor = makeEditor(TEMPO_SCHEMA, TEMPO_LABELS, TEMPO_DEFAULTS);

// home-assistant-gazpar ne garde que les 14 derniers relevés quotidiens dans ses attributs :
// au-delà, la carte complète avec les statistiques long terme de Home Assistant.
const GAS_DAYS_SELECT = {
  name: "days",
  selector: { select: { mode: "dropdown", options: [
    { value: "7", label: "7 jours" }, { value: "14", label: "14 jours" }, { value: "31", label: "31 jours (complété par les statistiques)" },
  ] } },
};
const GAS_SCHEMA = [
  { name: "entity", required: true, selector: { entity: { domain: "sensor" } } },
  { name: "title", selector: { text: {} } },
  GAS_DAYS_SELECT,
  { name: "statistics", selector: { boolean: {} } },
  { name: "statistic_id", selector: { statistic: {} } },
  { name: "price", selector: { number: { min: 0, max: 1, step: 0.0001, mode: "box", unit_of_measurement: "€/kWh" } } },
  THEME_SELECT,
  { name: "show_pce", selector: { boolean: {} } },
  SCHEMA.find((s) => s.name === "font_size"),
].filter(Boolean);
const GAS_LABELS = {
  entity: "Compteur Gazpar (sensor.gazpar de l'intégration home-assistant-gazpar)",
  title: "Titre",
  days: "Historique affiché",
  statistics: "Au-delà de 14 jours, compléter avec les statistiques long terme (bêta)",
  statistic_id: "Statistique à lire (facultatif, par défaut celle du compteur ; par exemple celle de Gazpar2HAWS)",
  price: "Prix du kWh de gaz, pour estimer le coût (facultatif)",
  theme: "Couleurs de la carte",
  show_pce: "Afficher le numéro de PCE",
  font_size: "Taille du texte",
};
const ContentCardLinkyNewGazparEditor = makeEditor(GAS_SCHEMA, GAS_LABELS, GAS_DEFAULTS);

const BOTTLE_SCHEMA = [
  { name: "manual", selector: { boolean: {} } },
  { name: "ask_price", selector: { boolean: {} } },
  { name: "min_days_between", selector: { number: { min: 0, max: 30, step: 1, mode: "box", unit_of_measurement: "jours" } } },
  { name: "installed", selector: { entity: { domain: "input_datetime" } } },
  { name: "average", selector: { entity: { domain: "sensor" } } },
  { name: "price", selector: { entity: { domain: ["input_number", "sensor"] } } },
  { name: "capacity", selector: { entity: { domain: ["input_number", "sensor"] } } },
  { name: "calendar", selector: { entity: { domain: "calendar" } } },
  { name: "calendar_summary", selector: { text: {} } },
  { name: "title", selector: { text: {} } },
  { name: "label", selector: { text: {} } },
  { name: "history", selector: { number: { min: 1, max: 20, step: 1, mode: "box" } } },
  { name: "warn_days", selector: { number: { min: 0, max: 60, step: 1, mode: "box", unit_of_measurement: "jours" } } },
  THEME_SELECT,
  SCHEMA.find((s) => s.name === "font_size"),
].filter(Boolean);
const BOTTLE_LABELS = {
  manual: "Mode manuel : bouton « Nouvelle bouteille » dans la carte (sans tag NFC ni automatisation)",
  ask_price: "Demander le prix à chaque nouvelle bouteille (vide = dernier prix connu)",
  min_days_between: "Ignorer un nouvel appui à moins de … jours (pas de double comptage)",
  installed: "Date d'installation de la bouteille (input_datetime ; en mode manuel, facultatif avec un calendrier)",
  average: "Durée moyenne d'une bouteille (capteur, facultatif : sinon calculée d'après le calendrier)",
  price: "Prix d'une recharge (input_number, ou un nombre en YAML)",
  capacity: "Capacité de la bouteille en kg (input_number, ou un nombre en YAML ; 10 par défaut)",
  calendar: "Calendrier où chaque changement est noté (facultatif : historique des bouteilles)",
  calendar_summary: "Titre des événements de changement dans le calendrier",
  title: "Titre",
  label: "Bouteille (texte sous le titre, par exemple Butane 10 kg)",
  history: "Bouteilles affichées dans l'historique",
  warn_days: "Alerte « bientôt vide » (jours restants)",
  theme: "Couleurs de la carte",
  font_size: "Taille du texte",
};
const ContentCardLinkyNewBouteilleEditor = makeEditor(BOTTLE_SCHEMA, BOTTLE_LABELS, BOTTLE_DEFAULTS);

/* ---------------------------------------------------------- enregistrement */

if (typeof customElements !== "undefined") {
  const define = (name, cls) => { if (!customElements.get(name)) customElements.define(name, cls); };
  define("content-card-linky-new", ContentCardLinkyNew);
  define("content-card-linky-new-editor", ContentCardLinkyNewEditor);
  // Compatibilité : les tableaux de bord créés avec l'ancien type continuent de fonctionner.
  define("content-card-linky-v2", class extends ContentCardLinkyNew {});
  define("content-card-linky-v2-editor", class extends ContentCardLinkyNewEditor {});
  define("content-card-linky-new-production", ContentCardLinkyNewProduction);
  define("content-card-linky-new-production-editor", ContentCardLinkyNewProductionEditor);
  define("content-card-linky-new-tempo", ContentCardLinkyNewTempo);
  define("content-card-linky-new-tempo-editor", ContentCardLinkyNewTempoEditor);
  define("content-card-linky-new-gazpar", ContentCardLinkyNewGazpar);
  define("content-card-linky-new-gazpar-editor", ContentCardLinkyNewGazparEditor);
  define("content-card-linky-new-bouteille", ContentCardLinkyNewBouteille);
  define("content-card-linky-new-bouteille-editor", ContentCardLinkyNewBouteilleEditor);
  define("content-card-linky-new-pleins", ContentCardLinkyNewPleins);
  window.customCards = window.customCards || [];
  const register = (type, name, description) => {
    if (!window.customCards.some((c) => c.type === type)) window.customCards.push({ type, name, description, preview: true });
  };
  register("content-card-linky-new", "Carte Enedis Linky New", "Carte pour MyElectricalData new (export Home Assistant du mode client).");
  register(
    "content-card-linky-new-tempo",
    "Carte Enedis Linky New · Tempo",
    "Mini-carte sur une ligne : couleur Tempo du jour et du lendemain, jours restants.",
  );
  register(
    "content-card-linky-new-production",
    "Carte Enedis Linky New · Production",
    "Production et bilan des échanges avec le réseau (injecté / soutiré), pour MyElectricalData new.",
  );
  register(
    "content-card-linky-new-gazpar",
    "Carte Enedis Linky New · Gazpar",
    "Consommation de gaz du compteur Gazpar (GRDF) : jour, semaine, mois, année, coût, avec l'intégration home-assistant-gazpar.",
  );
  register(
    "content-card-linky-new-bouteille",
    "Carte Enedis Linky New · Bouteille de gaz",
    "Bouteille de gaz (butane, propane) : jours en service, gaz restant estimé, fin estimée, coût, historique des bouteilles.",
  );
  console.info(`%c CARTE-ENEDIS-LINKY-NEW %c ${CARD_VERSION} `, "background:#96d21f;color:#1a2434;font-weight:700", "background:#1d93e3;color:#fff");
}

if (typeof module !== "undefined") module.exports = { MED, GAS, BOTTLE };
