import React from "react";
import { TodoProvider } from "./context/TodoContext";
import AppShell from "./components/AppShell";
import TodoForm from "./components/TodoForm";
import TodoFilters from "./components/TodoFilters";
import TodoList from "./components/TodoList";


export default function App() {
    return (
        <TodoProvider>
            <AppShell>
                <TodoForm />
                <TodoFilters />
                <TodoList />
            </AppShell>
        </TodoProvider>
    );
}