"use client";

import React, { createContext, useContext } from "react";
import type { Locale } from "./locale";
import type { Messages } from "./dictionary";

type MessagesContextValue = {
  locale: Locale;
  messages: Messages;
};

const MessagesContext = createContext<MessagesContextValue | null>(null);

type Props = {
  locale: Locale;
  messages: Messages;
  children: React.ReactNode;
};

export function MessagesProvider({ locale, messages, children }: Props) {
  return (
    <MessagesContext.Provider value={{ locale, messages }}>
      {children}
    </MessagesContext.Provider>
  );
}

export function useMessages() {
  const context = useContext(MessagesContext);
  if (!context) {
    throw new Error("useMessages must be used within MessagesProvider");
  }
  return context;
}
