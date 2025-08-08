export class ErrorRepository {
    constructor() {
        this.errors = new Map();
    }

    // Метод для добавления ошибки в репозиторий
    addError(code, description) {
        this.errors.set(code, description);
        return true
    }

    // Метод для получения текстового описания ошибки по коду
    translate(code) {
        return this.errors.get(code) || 'Unknown error';
    }
}

