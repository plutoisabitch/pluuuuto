import { createRoot } from "react-dom/client";
import { Route, Switch } from "wouter";
import App from "./App";
import Admin from "./pages/Admin";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <Switch>
    <Route path="/admin" component={Admin} />
    <Route path="/" component={App} />
  </Switch>
);
