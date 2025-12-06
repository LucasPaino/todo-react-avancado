import React, { useMemo } from "react";
import TodoItem from "./TodoItem";
import { useTodos } from "../context/TodoContext";
import styles from "../styles/styles";

export default function TodoList() {
  const { todos, toggleTodo, removeTodo, filter } = useTodos();

  const filtered = useMemo(() => {
    if (filter === "completed") return todos.filter(t => t.completed);
    if (filter === "pending") return todos.filter(t => !t.completed);
    return todos;
  }, [todos, filter]);

  if (!filtered.length) return <p style={styles.empty}>Nenhuma tarefa encontrada!</p>;

  return (
    <ul style={styles.list}>
      {filtered.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onRemove={removeTodo} />
      ))}
    </ul>
  );
}