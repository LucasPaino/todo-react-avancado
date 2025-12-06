import React, { useMemo } from "react";
import { useTodos } from "../context/TodoContext";
import styles from "../styles/styles";

export default function TodoFilters() {
  const { todos, filter, setFilter, clearAll } = useTodos();

  const counts = useMemo(() => ({
    all: todos.length,
    completed: todos.filter(t => t.completed).length,
    pending: todos.filter(t => !t.completed).length
  }), [todos]);

  return (
    <div style={styles.filters}>
      <button onClick={() => setFilter("all")}>Todas ({counts.all})</button>
      <button onClick={() => setFilter("pending")}>Pendentes ({counts.pending})</button>
      <button onClick={() => setFilter("completed")}>Concluídas ({counts.completed})</button>
      <button onClick={clearAll}>Limpar tudo</button>
    </div>
  );
}