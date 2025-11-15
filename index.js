import { SoftwareProject } from "./SoftwareProject.js";

const projects = [
    new SoftwareProject("CRM система", 90, false, "JavaScript"),
    new SoftwareProject("Мобильное приложение", 120, true, "Kotlin")
];

projects.forEach(p => p.show());