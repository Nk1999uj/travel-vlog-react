import { createRoot } from "react-dom/client";
import "../src/travel.css";
import App from "./App";

const root = createRoot(document.getElementById('root'))

root.render(
    <>
        <App/>
    </>
)