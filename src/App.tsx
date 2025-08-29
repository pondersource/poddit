import { useEffect, useState } from "react";
import { handleIncomingRedirect } from "@inrupt/solid-client-authn-browser";
import "./App.css";
import { SessionContext, type SessionInfo } from "./contexts/session";
import * as storage from "./functions/localStorage";
import { Shell } from "./components/Shell";

function App() {
  const [sessionInfo, setSessionInfo] = useState<
    SessionInfo | null | undefined
  >(undefined);
  useEffect(() => {
    setSessionInfo(undefined);
    handleIncomingRedirect({
      restorePreviousSession: false,
    }).then((info) => {
      if (info && info.isLoggedIn) {
        const lastAttemptedIdp = storage.getItem("last-attempted-idp");
        if (typeof lastAttemptedIdp === "string") {
          storage.setItem("last-successful-idp", lastAttemptedIdp);
        }
        setSessionInfo(info as SessionInfo);
      } else {
        setSessionInfo(null);
      }
    });
  }, []);

  return (
    <>
      <SessionContext.Provider value={sessionInfo}>
        <Shell />
      </SessionContext.Provider>
    </>
  );
}

export default App;
