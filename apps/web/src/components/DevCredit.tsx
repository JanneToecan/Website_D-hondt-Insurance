"use client";

import { useEffect } from "react";

/**
 * Developer signature printed to the browser console.
 * The visible footer credits the designer (Janne Claeys); this credits the
 * developer without altering the public-facing design.
 */
export function DevCredit() {
  useEffect(() => {
    console.log(
      "%cDeveloped by JVM",
      "color:#13284f;font-weight:700;font-size:14px;padding:2px 0;",
    );
  }, []);

  return null;
}
