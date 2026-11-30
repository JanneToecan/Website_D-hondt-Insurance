"use client";

import { useCallback, useState } from "react";
import { ApiError } from "@/lib/api/client";

/**
 * The state machine every public form runs. Shared because all four forms
 * (claim, contact, job application, newsletter) behave identically here: post
 * once, block re-submits while in flight, then either show the result or let
 * the visitor try again.
 *
 * Generic in the result because the forms answer differently — claim and
 * contact hand back a reference, newsletter hands back a subscription status.
 * The error carries the `ApiError` so a caller that needs to tell failures
 * apart (an expired confirmation link vs an unknown one) can read its code.
 */
export type SubmissionState<TResult> =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; result: TResult }
  | { status: "error"; error: ApiError | null };

export function useSubmission<TPayload, TResult>(submit: (payload: TPayload) => Promise<TResult>) {
  const [state, setState] = useState<SubmissionState<TResult>>({ status: "idle" });

  const send = useCallback(
    async (payload: TPayload) => {
      // Guard against a double-click posting the same claim twice.
      setState((current) => (current.status === "submitting" ? current : { status: "submitting" }));
      try {
        setState({ status: "success", result: await submit(payload) });
      } catch (error) {
        // The backend's message is English and developer-facing, so it goes to
        // the console while the form shows its own translated copy.
        if (error instanceof ApiError) {
          console.error(`Submission failed [${error.errorCode ?? error.status}]: ${error.message}`);
          setState({ status: "error", error });
        } else {
          console.error("Submission failed", error);
          setState({ status: "error", error: null });
        }
      }
    },
    [submit],
  );

  const reset = useCallback(() => setState({ status: "idle" }), []);

  return { state, send, reset };
}
