import type { ReactNode } from "react";

export const Shell = (props: { children: ReactNode }) => {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        {props.children}
      </div>
    </>
  );
};
