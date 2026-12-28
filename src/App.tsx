import { lazy, Suspense, useEffect, useState } from "react";
import {
  EVENTS,
  getDefaultSession,
  handleIncomingRedirect,
} from "@inrupt/solid-client-authn-browser";
import { SessionContext, type SessionInfo } from "./contexts/session";
import * as storage from "./functions/localStorage";
import { Shell } from "./components/Shell";
import { Home } from "./components/Home";
import { chooseOtherStorage, usesOtherStorage } from "./storage/choice";

// Only loaded for those who use it, because it is larger than the rest of
// Poddit together.
const OtherStorageHome = lazy(() =>
  import("./components/otherStorage/OtherStorageHome").then((module) => ({
    default: module.OtherStorageHome,
  })),
);

function App() {
  const [isOther, setIsOther] = useState(usesOtherStorage);
  const choose = (other: boolean) => {
    chooseOtherStorage(other);
    setIsOther(other);
  };

  return (
    <Shell>
      {isOther ? (
        <Suspense fallback={<>Loading…</>}>
          <OtherStorageHome onUseSolid={() => choose(false)} />
        </Suspense>
      ) : (
        <SolidApp onUseOtherStorage={() => choose(true)} />
      )}
    </Shell>
  );
}

function SolidApp(props: { onUseOtherStorage: () => void }) {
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

    const defaultSession = getDefaultSession();
    const logoutListener = () => setSessionInfo(null);
    defaultSession.events.addListener(EVENTS.LOGOUT, logoutListener);

    return () => {
      defaultSession.events.removeListener(EVENTS.LOGOUT, logoutListener);
    };
  }, []);

  return (
    <>
      <SessionContext.Provider value={sessionInfo}>
        <Home onUseOtherStorage={props.onUseOtherStorage} />
      </SessionContext.Provider>
    </>
  );
}

export default App;
