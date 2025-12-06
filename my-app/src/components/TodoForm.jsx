import React from "react";
import { useTodos } from "../context/TodoContext";
import useInput from "../hooks/useInput";
import styles from "../styles/styles";

export default function TodoForm() {
  const { addTodo } = useTodos();
  const input = useInput("");

  const submit = (e) => {
    e.preventDefault();
    addTodo(input.value);
    input.reset();
  };

  return (
    <form onSubmit={submit} style={styles.form}>
      <input
        value={input.value}
        onChange={input.onChange}
        placeholder="Nova tarefa..."
        style={styles.input}
      />
      <button type="submit" style={styles.addButton}>Adicionar</button>
    </form>
  );
}