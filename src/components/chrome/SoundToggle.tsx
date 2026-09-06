"use client";

import { useSyncExternalStore } from "react";
import { useT } from "@/components/i18n/I18nProvider";
import { getServerSoundSnapshot, getSoundSnapshot, setSound, subscribeSound } from "@/lib/thock";

export function SoundToggle({ className = "" }: { className?: string }) {
  const t = useT();
  const on = useSyncExternalStore(subscribeSound, getSoundSnapshot, getServerSoundSnapshot);

  return (
    <button
      type="button"
      onClick={() => setSound(!on)}
      aria-pressed={on}
      aria-label={on ? t("nav.soundOn") : t("nav.soundOff")}
      className={`key ${on ? "key--caret" : "key--paper"} h-9 w-9 text-sm ${className}`}
      style={{ "--key-travel": "3px" } as React.CSSProperties}
      data-cursor="hover"
    >
      {on ? "♪" : "·"}
    </button>
  );
}
