import { HomePage } from "./pages/HomePage.js";
import { AboutPage } from "./pages/AboutPage.js";
import { ContactPage } from "./pages/ContactPage.js";
export const routes = {
"/home": HomePage,
"/about": AboutPage,
"/contact": ContactPage,
};
export function router() {
let path = window.location.hash.replace("#", "");
if (path === "") {
path = "/home";
}
const PageClass = routes[path] || HomePage;
const page = new PageClass({sekolah:"SMK YADIKA SOREANG"});
document.getElementById("app").innerHTML = page.render();
}