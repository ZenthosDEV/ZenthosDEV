// Seasonal snow effect. Change `enabled`, then rebuild/redeploy the site.
export const SNOW_CONFIG = {
  enabled: true,        // true = show snow, false = switch it off completely
  desktopFlakes: 120,   // number of flakes on wide screens
  mobileFlakes: 50,     // number of flakes on screens narrower than 768px
  mouseRadius: 110,     // how close (px) the cursor gets before flakes move away
};
