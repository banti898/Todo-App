const todoKey = "TodoApp";

export const getLocalStorageTodoData = () => {
    const rawTodos = localStorage.getItem(todoKey);

    // Check if the value is missing OR the literal string "undefined"
    if (!rawTodos || rawTodos === "undefined") return [];
    try {
        return JSON.parse(rawTodos);
    } catch (e) {
        console.error("Failed to parse todos from localStorage", e);
        return [];
    }
};

export const setLocalStorageTodoData = (task) => {

    return localStorage.setItem(todoKey, JSON.stringify(task));
};