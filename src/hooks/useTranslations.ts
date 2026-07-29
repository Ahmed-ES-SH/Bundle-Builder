import en from "../translations/en.json";

// ==============================
// Types
// ==============================

export type Messages = typeof en;

type NestedKeys<T> = T extends object
  ? {
      [K in keyof T & string]:
        | K
        | (T[K] extends object ? `${K}.${NestedKeys<T[K]>}` : never);
    }[keyof T & string]
  : never;

type PathValue<T, P extends string> = P extends `${infer K}.${infer Rest}`
  ? K extends keyof T
    ? PathValue<T[K], Rest>
    : never
  : P extends keyof T
    ? T[P]
    : never;

// ==============================
// Safe Getter
// ==============================

function getNestedValue<T, P extends NestedKeys<T>>(
  obj: T,
  path: P,
): PathValue<T, P> {
  return path.split(".").reduce<unknown>((current, key) => {
    if (typeof current === "object" && current !== null && key in current) {
      return (current as Record<string, unknown>)[key];
    }

    throw new Error(`Missing translation key: ${path}`);
  }, obj) as PathValue<T, P>;
}

// ==============================
// Hook
// ==============================

export function useTranslation() {
  const t = <P extends NestedKeys<Messages>>(path: P): PathValue<Messages, P> =>
    getNestedValue(en, path);

  return {
    lang: "en" as const,
    t,
  };
}
