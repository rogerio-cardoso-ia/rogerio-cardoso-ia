// Runs before paint: marks <html data-trail="on"> when the reader has a trail persona, so the CSS can
// hide what competes with the trail (journeys, free navigation) without a flash. See TrailFlag.tsx.
export const trailBootScript = `try{var p=JSON.parse(localStorage.getItem("trail-persona")||"null");document.documentElement.dataset.trail=p&&p.role&&p.goal?"on":"off"}catch(e){document.documentElement.dataset.trail="off"}`;
