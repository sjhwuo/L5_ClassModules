export class Project {
    #title;
    #duration;
    #isCompleted;

    constructor(title = "Без названия", duration = 0, isCompleted = false) {
        this.#title = title;
        this.#duration = duration;
        this.#isCompleted = isCompleted;
    }

    get title() { return this.#title; }
    get duration() { return this.#duration; }
    get isCompleted() { return this.#isCompleted; }

    set title(value) { this.#title = value; }
    set duration(value) { this.#duration = value; }
    set isCompleted(value) { this.#isCompleted = value; }

    #markUrgent() {
        this.#duration = Math.max(1, this.#duration - 5);
    }

    show() {
        console.log("Проект");
        console.log("Название:", this.#title);
        console.log("Длительность:", this.#duration);
        console.log("Завершён:", this.#isCompleted);
    }

    delete() {
        console.log("Экземпляр Project удалён");
        return null;
    }

    copy() {
        return this;
    }

    static clone(project) {
        return new Project(project.title, project.duration, project.isCompleted);
    }
}