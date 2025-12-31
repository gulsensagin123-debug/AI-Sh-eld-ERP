
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

console.log("AI SHIELD OS: Booting sequence started...");

const container = document.getElementById('root');

if (container) {
  try {
    const root = createRoot(container);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    console.log("AI SHIELD OS: UI Core mounted successfully.");
  } catch (error) {
    console.error("AI SHIELD OS: Critical boot failure:", error);
    container.innerHTML = `<div style="color: red; padding: 20px; font-family: monospace;">BOOT ERROR: ${error instanceof Error ? error.message : 'Unknown core failure'}</div>`;
  }
} else {
  console.error("AI SHIELD OS: Root container not found.");
}
