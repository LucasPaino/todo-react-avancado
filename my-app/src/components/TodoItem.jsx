import React from "react";
import styles from "../styles/styles";

function TodoItem({ todo, onToggle, onRemove }) {
  return (
    <li style={styles.todoItem}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span style={{ textDecoration: todo.completed ? "line-through" : "none", opacity: todo.completed ? 0.6 : 1 }}>
          {todo.text}
        </span>
      </label>
      <button onClick={() => onRemove(todo.id)}>Remover</button>
    </li>
  );
}

export default React.memo(TodoItem);