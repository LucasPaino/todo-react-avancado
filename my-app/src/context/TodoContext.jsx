import React, { createContext, useContext, useMemo, useCallback } from "react";
import useLocalStorage from "../hooks/useLocalStorage";


const TodoContext = createContext(null);


export function TodoProvider({ children }) {
    const [todos, setTodos] = useLocalStorage("todos_v1", []);
    const [filter, setFilter] = useLocalStorage("todos_filter_v1", "all");


    const addTodo = useCallback((text) => {
        if (!text.trim()) return;
        const newTodo = { id: Date.now().toString(), text: text.trim(), completed: false };
        setTodos((prev) => [newTodo, ...prev]);
    }, [setTodos]);


    const toggleTodo = useCallback((id) => {
        setTodos((prev) => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    }, [setTodos]);


    const removeTodo = useCallback((id) => {
        setTodos((prev) => prev.filter(t => t.id !== id));
    }, [setTodos]);


    const clearAll = useCallback(() => setTodos([]), [setTodos]);


    const value = useMemo(() => ({ todos, addTodo, toggleTodo, removeTodo, clearAll, filter, setFilter }),
        [todos, addTodo, toggleTodo, removeTodo, clearAll, filter, setFilter]
    );


    return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}


export function useTodos() {
    const ctx = useContext(TodoContext);
    if (!ctx) throw new Error("useTodos precisa estar dentro de TodoProvider");
    return ctx;
}