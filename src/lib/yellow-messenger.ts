export type YellowMessengerConfig = {
  bot: string;
  host: string;
  payload: Record<string, unknown>;
};

type YellowMessengerCallable = (command: string, data?: unknown) => void;

type YellowMessengerStub = {
  q: unknown[];
  c: (...args: unknown[]) => void;
};

declare global {
  interface Window {
    ymConfig?: YellowMessengerConfig;
    YellowMessenger?: YellowMessengerCallable | YellowMessengerStub;
    YellowMessengerPlugin?: {
      init: (opts: { payload: Record<string, unknown> }) => void;
    };
  }
}

const BOT_ID = "x1777284338518";
const HOST = "https://r4.cloud.yellow.ai";
const WIDGET_SRC = "https://cdn.yellowmessenger.com/plugin/widget-v2/latest/dist/main.min.js";

function isCallable(
  ic: Window["YellowMessenger"],
): ic is (command: string, data?: unknown) => void {
  return typeof ic === "function";
}

/** 1. Initial config (matches MedLine_Demo.html) */
export function setYellowMessengerConfig(payload: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  window.ymConfig = {
    bot: BOT_ID,
    host: HOST,
    payload,
  };
}

/** 2. Load widget script (same flow as demo `loadYellowBot`) */
export function loadYellowMessengerWidget(): void {
  if (typeof document === "undefined") return;

  const w = window;
  const ic = w.YellowMessenger;

  if (isCallable(ic)) {
    ic("reattach_activator");
    ic("update", w.ymConfig as YellowMessengerConfig);
    return;
  }

  const d = document;

  type MessengerStub = ((...args: unknown[]) => void) & {
    q: unknown[];
    c: (e: unknown) => void;
  };

  const i = function (...args: unknown[]) {
    i.c(args);
  } as MessengerStub;

  i.q = [];
  i.c = function (e: unknown) {
    i.q.push(e);
  };
  w.YellowMessenger = i as Window["YellowMessenger"];

  const e = d.createElement("script");
  e.type = "text/javascript";
  e.async = true;
  e.src = WIDGET_SRC;
  const t = d.getElementsByTagName("script")[0];
  t?.parentNode?.insertBefore(e, t);
}

export type YellowLoginPayload = {
  email: string;
  password: string;
};

/**
 * After login: pass credentials to Yellow (same flow as MedLine_Demo.html;
 * payload extended with `password` as entered in the Medline form).
 */
export function updateYellowMessengerAfterLogin({ email, password }: YellowLoginPayload): void {
  if (typeof window === "undefined") return;

  const payload: Record<string, unknown> = { email, password };

  if (
    window.YellowMessengerPlugin &&
    typeof window.YellowMessengerPlugin.init === "function"
  ) {
    window.YellowMessengerPlugin.init({ payload });
    return;
  }

  window.ymConfig = {
    bot: BOT_ID,
    host: HOST,
    payload,
  };

  const ic = window.YellowMessenger;
  if (isCallable(ic)) {
    ic("update", window.ymConfig);
  }
}

/** Same flow as MedLine_Demo.html: payload `{ email }` only. */
export function updateYellowMessengerWithEmail(email: string): void {
  if (typeof window === "undefined") return;
  const trimmed = email.trim();
  if (!trimmed) return;

  const payload: Record<string, unknown> = { email: trimmed };

  if (
    window.YellowMessengerPlugin &&
    typeof window.YellowMessengerPlugin.init === "function"
  ) {
    window.YellowMessengerPlugin.init({ payload });
    return;
  }

  window.ymConfig = {
    bot: BOT_ID,
    host: HOST,
    payload,
  };

  const ic = window.YellowMessenger;
  if (isCallable(ic)) {
    ic("update", window.ymConfig);
  }
}

/** Optional: clear user context on logout */
export function clearYellowMessengerPayload(): void {
  if (typeof window === "undefined") return;
  setYellowMessengerConfig({});
  const ic = window.YellowMessenger;
  if (isCallable(ic) && window.ymConfig) {
    ic("update", window.ymConfig);
  }
}

export {};
