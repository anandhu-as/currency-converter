import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { CurrencyContextProvider } from "./ContextApi/CurrencyContext.jsx";

createRoot(document.getElementById("root")).render(

    <CurrencyContextProvider>
        <App/>
    </CurrencyContextProvider>
);
