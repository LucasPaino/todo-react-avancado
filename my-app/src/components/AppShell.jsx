import React from "react";
import styles from "../styles/styles";

export default function AppShell({ children }) {
  return <div style={styles.app}><div style={styles.container}>{children}</div></div>;
}