import './index.css'
import { createRoot } from "react-dom/client";
import App from "./App.jsx";    // App.js should export default App
import "./App.css";

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("No #root element found in index.html");
}
createRoot(rootEl).render(<App />);