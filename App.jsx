import React from "react";
import { ButtonCounter } from "./components/ButtonCounter";
import "./style.scss";

export const App = () => {
  return (
    <div class="p-2">
      <h1>React JSX Starter</h1>
      <ButtonCounter name="Some Title" />
    </div>
  );
};
