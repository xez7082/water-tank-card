import { css } from "lit";

export const cardStyles = css`
  :host {
    /* Variables de Palette Globale */
    --bg-main: #030b18;
    --bg-secondary: #071425;
    --glass: rgba(12, 22, 42, 0.55);
    --glass-border: rgba(255, 255, 255, 0.08);
    --blue: #2ea8ff;
    --blue2: #00c8ff;
    --green: #5dff7f;
    --orange: #ff9f43;
    --purple: #8b5cf6;
    
    display: block;
    width: 100%;
    container-type: inline-size;
  }

  /* ==========================================================================
     CONTENEUR CARTE PRINCIPALE (ha-card)
     ========================================================================== */
  ha-card {
    overflow: hidden;
    border-radius: var(--ha-card-border-radius, 32px);
    background: linear-gradient(
      145deg,
      rgba(8, 15, 28, 0.96),
      rgba(4, 10, 20, 0.98)
    );
    border: 1px solid rgba(255, 255, 255, 0.06);
    box-shadow: 
      0 15px 40px rgba(0, 0, 0, 0.55),
      inset 0 1px 0 rgba(255, 255, 255, 0.04);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    padding: 24px;
    transition: border-color 0.3s ease, box-shadow 0.3s ease;
    width: 100%;
    box-sizing: border-box;
  }

  .tank-alert-active {
    border: 1px solid rgba(255, 82, 82, 0.4) !important;
    box-shadow: 0 0 20px rgba(255, 82, 82, 0.25), 0 15px 40px rgba(0, 0, 0, 0.55) !important;
  }

  /* Structure de Grille Principale rééquilibrée à 50% / 50% pour remplir l'espace */
  .water-tank-dashboard {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 32px;
    min-height: 500px;
    align-items: center;
    width: 100%;
  }

  /* ==========================================================================
     SECTION RÉSERVOIR (Lefthand Side)
     ========================================================================== */
  .tank-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 100%;
    height: 100%;
    gap: 16px;
    box-sizing: border-box;
    padding-left: 52px;
  }

  /* Suppression de la largeur fixe (300px) -> Prend toute la place allouée */
  .tank-container {
    position: relative;
    width: 100%;
    max-width: 360px; /* Légère retenue pour garder une forme de cuve harmonieuse */
    height: 440px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

/* ==========================================================================
     ÉCHELLE DE GRADUATION (Ajustée au pixel près contre la cuve)
     ========================================================================== */
  .tank-scale {
    position: absolute;
    left: -52px;
    top: 0;
    bottom: 0;
    width: 40px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-end;
    color: #c3d0e0;
    font-size: 14px;
    font-weight: 600;
    z-index: 15;          /* Passe au-dessus des reflets */
    pointer-events: none;
  }

  /* Ligne verticale de la jauge */
  .tank-scale::before {
    content: "";
    position: absolute;
    right: -8px;          /* Rapprochement de la ligne contre le bord de la cuve */
    top: 0;
    width: 2px;
    height: 100%;
    background: linear-gradient(
      to bottom,
      rgba(255, 255, 255, 0.3),
      rgba(255, 255, 255, 0.1)
    );
  }

  /* Pointeur physique dynamique */
  .tank-indicator {
    position: absolute;
    right: -13px;         /* Ajusté pour mordre pile sur la ligne */
    width: 12px;
    height: 4px;
    border-radius: 50px;
    background: var(--blue2);
    transform: translateY(50%);
    box-shadow: 
      0 0 8px var(--blue2),
      0 0 15px var(--blue2);
    transition: bottom 0.8s cubic-bezier(0.22, 0.61, 0.36, 1);
    z-index: 20;
  }

  /* ==========================================================================
     STRUCTURE 3D DE LA CUVE
     ========================================================================== */
  .tank {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 50px 50px 30px 30px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.02);
    border: 5px solid rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(10px);
    box-shadow: 
      inset 0 0 0 1px rgba(255, 255, 255, 0.05),
      inset 0 -40px 80px rgba(255, 255, 255, 0.02),
      0 15px 45px rgba(0, 0, 0, 0.5);
  }

  .tank::before {
    content: "";
    position: absolute;
    left: 12px;
    top: 15px;
    bottom: 15px;
    width: 20px;
    border-radius: 30px;
    background: linear-gradient(
      to right,
      rgba(255, 255, 255, 0.18),
      rgba(255, 255, 255, 0)
    );
    z-index: 10;
    pointer-events: none;
  }

  .tank::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 70px;
    background: linear-gradient(
      to bottom,
      rgba(255, 255, 255, 0.08),
      transparent
    );
    z-index: 10;
    pointer-events: none;
  }

  /* ==========================================================================
     FLUIDE INTERNE (L'Eau)
     ========================================================================== */
  .water {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    background: linear-gradient(to top, #0c7bff, #20b4ff);
    box-shadow: 
      inset 0 0 40px rgba(255, 255, 255, 0.2),
      0 0 25px rgba(0, 200, 255, 0.25);
    transition: height 1.5s cubic-bezier(0.22, 0.61, 0.36, 1);
  }

  .water-glow {
    position: absolute;
    top: -15px;
    left: 0;
    right: 0;
    height: 30px;
    background: rgba(0, 200, 255, 0.6);
    filter: blur(15px);
    z-index: 2;
  }

  .water-reflection {
    position: absolute;
    top: 0;
    right: 12px;
    bottom: 0;
    width: 15px;
    background: linear-gradient(to left, rgba(255, 255, 255, 0.1), transparent);
    z-index: 3;
    pointer-events: none;
  }

  /* ==========================================================================
     VAGUES ANIMÉES
     ========================================================================== */
  .wave {
    position: absolute;
    width: 200%;
    height: 70px;
    left: 0;
    top: -35px;
    fill: #20b4ff;
    z-index: 1;
  }

  .wave1 {
    opacity: 0.85;
    animation: waveMove1 12s linear infinite;
  }

  .wave2 {
    opacity: 0.4;
    top: -28px;
    fill: #5ad7ff;
    animation: waveMove2 18s linear infinite;
  }

  @keyframes waveMove1 {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  @keyframes waveMove2 {
    from { transform: translateX(-50%); }
    to { transform: translateX(0); }
  }

  /* ==========================================================================
     BULLES DE FOND
     ========================================================================== */
  .bubble {
    position: absolute;
    bottom: -20px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.4);
    box-shadow: 0 0 6px rgba(255, 255, 255, 0.5);
    animation: bubbleRise linear infinite;
    pointer-events: none;
  }

  @keyframes bubbleRise {
    0% {
      transform: translateY(0) scale(1);
      opacity: 0;
    }
    15% { opacity: 0.6; }
    90% { opacity: 0.6; }
    100% {
      transform: translateY(-500px) scale(0.4);
      opacity: 0;
    }
  }

  /* ==========================================================================
     TEXTE SUPERPOSÉ
     ========================================================================== */
  .tank-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 20;
    pointer-events: none;
  }

  .tank-percent {
    font-size: 56px;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -1px;
    text-shadow: 
      0 4px 15px rgba(0, 0, 0, 0.6),
      0 0 30px rgba(0, 200, 255, 0.35);
  }

  .tank-volume {
    font-size: 22px;
    font-weight: 600;
    color: #fff;
    margin-top: 4px;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.7);
  }

  .tank-footer {
    width: 100%;
    max-width: 360px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 16px;
    gap: 12px;
    padding: 0 4px;
  }

  .tank-status {
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .tank-capacity {
    color: #c3d0e0;
  }

  /* ==========================================================================
     MESURES ET COMMANDES
     ========================================================================== */
  .stats-panel { display: flex; flex-direction: column; gap: 16px; width: 100%; min-width: 0; }
  .stats-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; }
  .stats-title { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .stats-title ha-icon { color: var(--blue); --mdc-icon-size: 32px; filter: drop-shadow(0 0 8px var(--blue)); }
  .stats-title h2 { margin: 0; color: #fff; font-size: 22px; line-height: 1.25; font-weight: 600; }
  .stats-title span { font-size: 16px; color: #c3d0e0; }

  .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 12px; }
  .stat-card {
    display: flex; align-items: center; gap: 12px; padding: 14px 16px; border-radius: 20px; min-width: 0;
    background: rgba(10, 20, 40, 0.6); border: 1px solid rgba(255, 255, 255, 0.12); box-sizing: border-box;
  }
  .stat-icon {
    width: 48px; height: 48px; border-radius: 14px; flex-shrink: 0; display: flex; align-items: center; justify-content: center;
    color: var(--card-color); background: rgba(255, 255, 255, 0.06);
    background: color-mix(in srgb, var(--card-color) 18%, transparent);
  }
  .stat-icon ha-icon { --mdc-icon-size: 26px; }
  .stat-content { min-width: 0; }
  .stat-label { color: #c3d0e0; font-size: 15px; line-height: 1.25; }
  .stat-value { color: #fff; font-size: 24px; font-weight: 700; line-height: 1.3; }

  .bloc { display: flex; flex-direction: column; gap: 10px; padding-top: 14px; border-top: 1px solid rgba(255, 255, 255, 0.12); }
  .bloc h3 { margin: 0; font-size: 16px; font-weight: 600; color: #c3d0e0; }
  .temperatures { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 140px), 1fr)); gap: 10px; }
  .temperature { display: flex; flex-direction: column; gap: 4px; padding: 10px 12px; border-radius: 12px; background: rgba(255, 255, 255, 0.06); min-width: 0; }
  .temperature span { font-size: 15px; color: #c3d0e0; overflow-wrap: anywhere; }
  .temperature strong { font-size: 20px; color: #ffb56b; }

  .commande { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 12px; background: rgba(255, 255, 255, 0.06); }
  .commande > ha-icon { color: #b9a5ff; --mdc-icon-size: 24px; }
  .commande-nom { flex: 1 1 120px; font-size: 16px; color: #fff; overflow-wrap: anywhere; }
  .fleches { display: flex; gap: 8px; }

  .bouton {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; min-width: 48px; padding: 0 18px;
    border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.35); background: rgba(255, 255, 255, 0.08);
    color: #fff; font: inherit; font-size: 16px; font-weight: 600; cursor: pointer;
  }
  .bouton.carre { padding: 0; }
  .bouton.actif { border-color: #34d399; background: rgba(52, 211, 153, 0.25); }
  .bouton:disabled { opacity: 0.6; cursor: default; }
  .bouton:focus-visible, .camera:focus-visible { outline: 3px solid #fff; outline-offset: 2px; }
  .bouton ha-icon { --mdc-icon-size: 24px; }

  .cameras { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 10px; }
  .camera {
    position: relative; aspect-ratio: 16 / 10; padding: 0; overflow: hidden; cursor: pointer; font: inherit;
    border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.2); background: rgba(0, 0, 0, 0.5);
  }
  .camera ha-camera-stream, .camera img { width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
  .camera-vide { font-size: 15px; color: #c3d0e0; }
  .camera-nom { position: absolute; left: 0; right: 0; bottom: 0; padding: 6px 10px; font-size: 15px; text-align: left; color: #fff; background: rgba(0, 0, 0, 0.7); }

  /* ==========================================================================
     BANDEAU DU BAS
     ========================================================================== */
  .tank-technical-footer {
    display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 24px; margin-top: 24px; padding-top: 14px;
    border-top: 1px solid rgba(255, 255, 255, 0.12); font-size: 16px; color: #c3d0e0;
  }
  .tank-technical-footer strong { color: #fff; }
  .tank-technical-footer ha-icon { --mdc-icon-size: 20px; vertical-align: middle; margin-right: 4px; }

  /* ==========================================================================
     CARTE ÉTROITE : la mise en page suit la largeur de la carte, pas celle de l'écran
     ========================================================================== */
  @container (max-width: 640px) {
    ha-card { padding: 16px; border-radius: var(--ha-card-border-radius, 24px); }
    .water-tank-dashboard { grid-template-columns: minmax(0, 1fr); gap: 24px; min-height: 0; }
    .tank-container { max-width: none; height: 320px; }
    .tank-footer { max-width: none; }
    .tank-percent { font-size: 48px; }
  }

  @media (prefers-reduced-motion: reduce) {
    .wave, .bubble { animation: none; }
  }
`;
