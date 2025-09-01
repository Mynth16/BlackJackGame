// main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // still import for @import "tailwindcss";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div className="bg-green-900 text-white min-h-screen flex flex-col items-center justify-center p-4">
      <App />
    </div>
  </React.StrictMode>
);
