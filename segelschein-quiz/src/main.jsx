import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import PasswordGate from "./PasswordGate.jsx";

function Root() {
  const [unlocked, setUnlocked] = React.useState(
    () => sessionStorage.getItem("demo-password") !== null
  );

  if (!unlocked) {
    return <PasswordGate onUnlock={() => setUnlocked(true)} />;
  }
  return <App />;
}

createRoot(document.getElementById("root")).render(<Root />);
