import { useContext } from "react";
import { MaisonStateContext, type MaisonStateContextValue } from "./maisonContext";

export const useMaisonState = (): MaisonStateContextValue => {
  const context = useContext(MaisonStateContext);
  if (!context) {
    throw new Error("useMaisonState must be used inside MaisonStateProvider");
  }
  return context;
};
