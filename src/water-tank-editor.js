import { LitElement, html, css } from "lit";

// Champs proposés dans l'écran de réglage, avec leur libellé et leur aide.
const capteur = (name) => ({ name, selector: { entity: { domain: ["sensor", "input_number", "number"] } } });

const SCHEMA_CUVE = [
  { name: "tank_level_entity", required: true, selector: { entity: { domain: ["sensor", "input_number", "number"] } } },
  { name: "capacity", required: true, selector: { number: { min: 1, max: 1000000, step: 1, mode: "box", unit_of_measurement: "L" } } },
  { name: "title", selector: { text: {} } },
  { name: "subtitle", selector: { text: {} } }
];

const SCHEMA_OPTIONS = [
  capteur("tank_volume_entity"),
  capteur("inflow_entity"),
  capteur("rain_entity"),
  capteur("temp_entity"),
  capteur("depth_entity"),
  { name: "sensor_state_entity", selector: { entity: {} } },
  { name: "alert_entity", selector: { entity: { domain: ["binary_sensor", "input_boolean"] } } }
];

const plusieurs = (name, domain) => ({ name, selector: { entity: { multiple: true, domain } } });

const SCHEMA_APPAREILS = [
  plusieurs("temperature_entities", ["sensor"]),
  plusieurs("switch_entities", ["switch", "light", "input_boolean"]),
  plusieurs("cover_entities", ["cover"]),
  plusieurs("camera_entities", ["camera"])
];

const LIBELLES = {
  temperature_entities: "Autres températures",
  switch_entities: "Prises et lumières",
  cover_entities: "Stores et volets",
  camera_entities: "Caméras",
  tank_level_entity: "Niveau de la cuve, en %",
  capacity: "Capacité de la cuve, en litres",
  title: "Titre",
  subtitle: "Sous-titre",
  tank_volume_entity: "Volume d'eau, en litres",
  inflow_entity: "Pluie directe, en litres",
  rain_entity: "Précipitations, en mm",
  temp_entity: "Température extérieure",
  depth_entity: "Profondeur, en cm",
  sensor_state_entity: "État du capteur",
  alert_entity: "Alerte de la cuve"
};

const AIDES = {
  tank_level_entity: "Obligatoire : un capteur de 0 à 100.",
  tank_volume_entity: "Laissez vide : la carte calcule le volume avec le niveau et la capacité."
};

const DEFAUTS = { title: "Ma cuve", subtitle: "Surveillance", capacity: 2000 };

export class WaterTankEditor extends LitElement {
  static get properties() {
    return { hass: {}, _config: { state: true } };
  }

  static get styles() {
    return css`
      .reglages { display: flex; flex-direction: column; gap: 24px; font-size: 16px; }
      h3 { margin: 0 0 12px; font-size: 18px; color: var(--primary-text-color); }
      p { margin: 0 0 12px; font-size: 14px; color: var(--primary-text-color); }
    `;
  }

  // ha-form est chargé à la demande par Home Assistant : on force son chargement.
  connectedCallback() {
    super.connectedCallback();
    if (customElements.get("ha-form")) return;
    window.loadCardHelpers?.()
      .then((h) => h.createCardElement({ type: "entities", entities: [] }))
      .then((c) => c?.constructor?.getConfigElement?.())
      .catch(() => {});
  }

  setConfig(config) {
    this._config = { ...config };
  }

  _libelle = (champ) => LIBELLES[champ.name] || champ.name;
  _aide = (champ) => AIDES[champ.name];

  _formulaire(schema) {
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${{ ...DEFAUTS, ...this._config }}
        .schema=${schema}
        .computeLabel=${this._libelle}
        .computeHelper=${this._aide}
        @value-changed=${this._change}
      ></ha-form>`;
  }

  render() {
    if (!this.hass || !this._config) return html``;
    return html`
      <div class="reglages">
        <section><h3>La cuve</h3>${this._formulaire(SCHEMA_CUVE)}</section>
        <section>
          <h3>Autres mesures</h3>
          <p>Facultatif : laissez vide ce que vous n'avez pas.</p>
          ${this._formulaire(SCHEMA_OPTIONS)}
        </section>
        <section>
          <h3>Appareils autour de la cuve</h3>
          <p>Facultatif : rien ne s'affiche si vous ne choisissez rien.</p>
          ${this._formulaire(SCHEMA_APPAREILS)}
        </section>
      </div>`;
  }

  _change(ev) {
    ev.stopPropagation();
    const config = { ...this._config, ...ev.detail.value };
    // On n'écrit ni les champs vides, ni les valeurs par défaut jamais modifiées.
    for (const cle of Object.keys(config)) {
      const vide = config[cle] === "" || config[cle] === undefined || config[cle] === null || (Array.isArray(config[cle]) && !config[cle].length);
      const defaut = config[cle] === DEFAUTS[cle] && !(cle in this._config);
      if (vide || defaut) delete config[cle];
    }
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
}

if (!customElements.get("water-tank-editor")) customElements.define("water-tank-editor", WaterTankEditor);
