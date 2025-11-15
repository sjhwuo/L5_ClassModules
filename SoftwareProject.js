import { Project } from "./Project.js";

export class SoftwareProject extends Project {
    #programmingLanguage;

    constructor(title, duration, isCompleted, programmingLanguage = "JavaScript") {
        super(title, duration, isCompleted);
        this.#programmingLanguage = programmingLanguage;
    }

    get programmingLanguage() { return this.#programmingLanguage; }
    set programmingLanguage(lang) { this.#programmingLanguage = lang; }

    show() {
        super.show();
        console.log("Язык разработки:", this.#programmingLanguage);
    }

    delete() {
        console.log("Экземпляр SoftwareProject удалён");
        return null;
    }

    copy() {
        return this;
    }

    static clone(project) {
        return new SoftwareProject(
            project.title,
            project.duration,
            project.isCompleted,
            project.programmingLanguage
        );
    }
}