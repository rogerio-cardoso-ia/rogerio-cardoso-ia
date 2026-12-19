// Runs before paint: applies the saved theme so the page never flashes the wrong palette.
// Dark is the default; "light" adds the class read by globals.css.
export const themeBootScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`;
