"use client";

import { useEffect } from "react";
import { loadYellowMessengerWidget, setYellowMessengerConfig } from "@/lib/yellow-messenger";

/**
 * Mirrors MedLine_Demo.html: set `ymConfig` then load the Yellow.ai widget on page load.
 */
export function YellowMessengerBoot() {
  useEffect(() => {
    setYellowMessengerConfig({});
    loadYellowMessengerWidget();
  }, []);

  return null;
}
