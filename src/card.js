import { LitElement, html } from "lit";

import { cardStyles } from "./styles.js";
import "./water-tank-editor.js"; 

class WaterTankCard extends LitElement {
  // Écran de réglage affiché par Home Assistant
  static getConfigElement() {
    return document.createElement("water-tank-editor");
  }

  // Réglages de départ : le premier capteur de niveau en % qui ressemble à une cuve
  static getStubConfig(hass) {
    const etats = Object.values(hass?.states || {}).filter(
      (s) => s.entity_id.startsWith("sensor.") && s.attributes.unit_of_measurement === "%" && s.attributes.device_class !== "battery"
    );
    const cuve = etats.find((s) => /cuve|citerne|niveau.*eau|water.*(level|tank)|tank/i.test(s.entity_id)) || etats[0];
    return { tank_level_entity: cuve ? cuve.entity_id : "sensor.niveau_cuve", capacity: 2000 };
  }

  static get styles() {
    return cardStyles;
  }

  static get properties() {
    return {
      hass: {},
      config: {},
      _showCameras: { type: Boolean, state: true }
    };
  }

  constructor() {
    super();
    this._level = 0;
    this._volume = 0;
    this._alert = false;
    this._showCameras = false;
    this._bubbles = Array.from({ length: 15 }, () => ({
      left: Math.random() * 100,
      size: 4 + Math.random() * 8,
      delay: Math.random() * 6,
      duration: 4 + Math.random() * 6
    }));
  }

  setConfig(config) {
    if (!config.tank_level_entity) {
      throw new Error("Choisissez le capteur de niveau de la cuve (tank_level_entity).");
    }
    this.config = {
      title: "Ma cuve",
      subtitle: "Surveillance",
      capacity: 2000,
      ...config
    };
  }

  set hass(hass) {
    const ancien = this._hass;
    this._hass = hass;
    if (!hass || !this.config) return;

    const niveau = parseFloat(hass.states[this.config.tank_level_entity]?.state);
    this._level = Number.isNaN(niveau) ? 0 : niveau;

    const volume = parseFloat(hass.states[this.config.tank_volume_entity]?.state);
    this._volume = Math.round(Number.isNaN(volume) ? (this._level / 100) * this.config.capacity : volume);

    this._alert = hass.states[this.config.alert_entity]?.state === "on";
    this.requestUpdate("hass", ancien);
  }

  get hass() { return this._hass; }
  getCardSize() { return 8; }

  // Entités réglées dans une option à choix multiple
  _liste(option) {
    const valeur = this.config[option];
    return (Array.isArray(valeur) ? valeur : valeur ? [valeur] : []).filter(Boolean);
  }

  _nom(entityId) {
    return this.hass.states[entityId]?.attributes.friendly_name || entityId;
  }

  // Valeur lisible d'une entité : « 12,4 °C », ou « -- » si elle ne répond pas
  _valeur(entityId, unite = "") {
    const etat = this.hass.states[entityId];
    if (!etat || ["unavailable", "unknown", ""].includes(etat.state)) return "--";
    const nombre = Number(etat.state);
    if (Number.isNaN(nombre)) return this.hass.formatEntityState?.(etat) || etat.state;
    const texte = nombre.toLocaleString(this.hass.locale?.language || "fr", { maximumFractionDigits: 1 });
    return `${texte} ${etat.attributes.unit_of_measurement || unite}`.trim();
  }

  _basculer(entityId) {
    this.hass.callService("homeassistant", "toggle", { entity_id: entityId });
  }

  _volet(entityId, service) {
    this.hass.callService("cover", service, { entity_id: entityId });
  }

  _toggleCameras() {
    this._showCameras = !this._showCameras;
  }

  // Ouvre la fenêtre d'information de Home Assistant
  _details(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }

  render() {
    if (!this.hass || !this.config) return html``;

    return html`
      <ha-card class="${this._alert ? 'tank-alert-active' : ''}">
        <div class="water-tank-dashboard">
          ${this.renderTank()}
          ${this.renderRightPanel()}
        </div>
        ${this.renderTechnicalFooter()}
      </ha-card>
    `;
  }

  renderTank() {
    const level = Math.max(0, Math.min(100, this._level));
    return html`
      <div class="tank-section">
        <div class="tank-container">
          ${this.renderScale(level)}
          <div class="tank">
            <div class="water" style="height:${level}%">
              <div class="water-glow"></div>
              ${this.renderWaves()}
              ${this.renderBubbles()}
              <div class="water-reflection"></div>
            </div>
            <div class="tank-overlay">
              <div class="tank-percent">${Math.round(level)}%</div>
              <div class="tank-volume">${this._volume} L</div>
            </div>
          </div>
        </div>
        <div class="tank-footer">
          <div class="tank-status" style="color: ${this._alert ? '#ff5252' : this.getTankStateColor(level)}">
            ${this._alert ? 'Alerte Cuve' : this.getTankStateLabel(level)}
          </div>
          <div class="tank-capacity">Capacité : ${this.config.capacity} L</div>
        </div>
      </div>
    `;
  }

  renderScale(level) {
    return html`
      <div class="tank-scale">
        <span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span>
        <div class="tank-indicator" style="bottom: ${level}%"></div>
      </div>
    `;
  }

  renderWaves() {
    return html`
      <svg class="wave wave1" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0,40 C150,120 350,0 600,40 C850,80 1050,0 1200,40 L1200,120 L0,120 Z"></path></svg>
      <svg class="wave wave2" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0,50 C200,0 400,120 600,50 C800,0 1000,120 1200,50 L1200,120 L0,120 Z"></path></svg>
    `;
  }

  renderBubbles() {
    return html`${this._bubbles.map(b => html`<span class="bubble" style="left: ${b.left}%; width: ${b.size}px; height: ${b.size}px; animation-delay: ${b.delay}s; animation-duration: ${b.duration}s;"></span>`)}`;
  }

  renderRightPanel() {
    const cameras = this._liste("camera_entities");
    const voirCameras = this._showCameras && cameras.length > 0;
    return html`
      <div class="stats-panel">
        <div class="stats-header">
          <div class="stats-title">
            <ha-icon icon="mdi:water"></ha-icon>
            <div>
              <h2>${this.config.title}</h2>
              <span>${this.config.subtitle}</span>
            </div>
          </div>
          ${cameras.length ? html`
            <button class="bouton ${voirCameras ? "actif" : ""}" aria-pressed=${voirCameras} @click=${this._toggleCameras}>
              <ha-icon icon=${voirCameras ? "mdi:view-dashboard-outline" : "mdi:cctv"}></ha-icon>
              ${voirCameras ? "Mesures" : "Caméras"}
            </button>` : ""}
        </div>
        ${voirCameras ? this.renderCameras(cameras) : this.renderMesures()}
      </div>
    `;
  }

  renderCameras(cameras) {
    return html`
      <div class="cameras">
        ${cameras.map((id) => {
          const etat = this.hass.states[id];
          const image = etat?.attributes.entity_picture;
          return html`
            <button class="camera" aria-label=${this._nom(id)} @click=${() => this._details(id)}>
              ${!etat || etat.state === "unavailable"
                ? html`<span class="camera-vide">Image indisponible</span>`
                : customElements.get("ha-camera-stream")
                  ? html`<ha-camera-stream muted .hass=${this.hass} .stateObj=${etat}></ha-camera-stream>`
                  : html`<img src=${this.hass.hassUrl ? this.hass.hassUrl(image) : image} alt="" />`}
              <span class="camera-nom">${this._nom(id)}</span>
            </button>`;
        })}
      </div>
    `;
  }

  renderMesures() {
    const c = this.config;
    const temperatures = this._liste("temperature_entities");
    const interrupteurs = this._liste("switch_entities");
    const volets = this._liste("cover_entities");
    return html`
      <div class="stats-grid">
        ${this.renderStatCard("mdi:gauge", "#2ea8ff", "Volume", `${this._volume} L`)}
        ${c.inflow_entity ? this.renderStatCard("mdi:water-plus", "#5dff7f", "Pluie directe", this._valeur(c.inflow_entity, "L")) : ""}
        ${c.rain_entity ? this.renderStatCard("mdi:weather-rainy", "#00d2ff", "Précipitations", this._valeur(c.rain_entity, "mm")) : ""}
        ${c.temp_entity ? this.renderStatCard("mdi:thermometer", "#ff9f43", "Température extérieure", this._valeur(c.temp_entity, "°C")) : ""}
      </div>

      ${temperatures.length ? html`
        <div class="bloc">
          <h3>Températures</h3>
          <div class="temperatures">
            ${temperatures.map((id) => html`
              <div class="temperature"><span>${this._nom(id)}</span><strong>${this._valeur(id, "°C")}</strong></div>`)}
          </div>
        </div>` : ""}

      ${interrupteurs.length || volets.length ? html`
        <div class="bloc">
          <h3>Commandes</h3>
          ${interrupteurs.map((id) => this.renderInterrupteur(id))}
          ${volets.map((id) => this.renderVolet(id))}
        </div>` : ""}
    `;
  }

  renderInterrupteur(id) {
    const etat = this.hass.states[id]?.state;
    const absent = !etat || etat === "unavailable";
    const allume = etat === "on";
    return html`
      <div class="commande">
        <ha-icon icon="mdi:power"></ha-icon>
        <span class="commande-nom">${this._nom(id)}</span>
        <button class="bouton ${allume ? "actif" : ""}" ?disabled=${absent} aria-pressed=${allume}
          aria-label=${`${this._nom(id)} : ${allume ? "allumé" : "éteint"}`} @click=${() => this._basculer(id)}>
          ${absent ? "Indisponible" : allume ? "Allumé" : "Éteint"}
        </button>
      </div>`;
  }

  renderVolet(id) {
    const etat = this.hass.states[id];
    const absent = !etat || etat.state === "unavailable";
    const position = etat?.attributes.current_position;
    const bouton = (service, icone, texte) => html`
      <button class="bouton carre" ?disabled=${absent} aria-label=${`${texte} ${this._nom(id)}`} @click=${() => this._volet(id, service)}>
        <ha-icon icon=${icone}></ha-icon>
      </button>`;
    return html`
      <div class="commande">
        <ha-icon icon="mdi:blinds"></ha-icon>
        <span class="commande-nom">${this._nom(id)}${position === undefined ? "" : ` (${position} %)`}</span>
        <span class="fleches">
          ${bouton("open_cover", "mdi:arrow-up", "Ouvrir")}
          ${bouton("stop_cover", "mdi:stop", "Arrêter")}
          ${bouton("close_cover", "mdi:arrow-down", "Fermer")}
        </span>
      </div>`;
  }

  renderStatCard(icon, color, title, value) {
    return html`
      <div class="stat-card" style="--card-color: ${color}">
        <div class="stat-icon"><ha-icon .icon=${icon}></ha-icon></div>
        <div class="stat-content">
          <div class="stat-label">${title}</div>
          <div class="stat-value">${value}</div>
        </div>
      </div>
    `;
  }

  renderTechnicalFooter() {
    const { depth_entity: profondeur, sensor_state_entity: capteur } = this.config;
    if (!profondeur && !capteur) return "";
    return html`
      <div class="tank-technical-footer">
        ${profondeur ? html`<div><ha-icon icon="mdi:ruler"></ha-icon> Profondeur : <strong>${this._valeur(profondeur, "cm")}</strong></div>` : ""}
        ${capteur ? html`<div><ha-icon icon="mdi:connection"></ha-icon> Capteur : <strong>${this._valeur(capteur)}</strong></div>` : ""}
      </div>
    `;
  }

  getTankStateColor(level) {
    if (level <= 15) return "#ff5252";
    if (level <= 35) return "#ff9f43";
    return "#5dff7f";
  }

  getTankStateLabel(level) {
    if (level <= 15) return "Critique";
    if (level <= 35) return "Faible";
    if (level <= 85) return "Normal";
    return "Plein";
  }
}

if (!customElements.get("water-tank-card")) customElements.define("water-tank-card", WaterTankCard);

window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === "water-tank-card")) window.customCards.push({
  type: "water-tank-card",
  name: "Nexus Cuve",
  preview: true,
  description: "Une carte au design Glassmorphism 3D pour surveiller le niveau d'une cuve d'eau et ses statistiques."
});
