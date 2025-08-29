import { useSessionInfo } from "../hooks/sessionInfo";
import { ConnectForm } from "./session/ConnectForm";

export const Shell = () => {
  const sessionInfo = useSessionInfo();

  if (typeof sessionInfo === "undefined") {
    return <>Loading…</>;
  }
  if (!sessionInfo?.webId) {
    return <><ConnectForm/></>;
  }

  return <>Logged in as {sessionInfo.webId}.</>;
};
