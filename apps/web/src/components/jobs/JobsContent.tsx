"use client";

import { useState } from "react";
import { ApplicationModal } from "@/components/jobs/ApplicationModal";
import { JobsList } from "@/components/jobs/JobsList";
import { JobsSpontaneous } from "@/components/jobs/JobsSpontaneous";
import { JobsWhy } from "@/components/jobs/JobsWhy";

/**
 * Owns the application modal for the whole Jobs page.
 *
 * There are two ways in — a vacancy's "Solliciteer hier" and the spontaneous
 * band — and they open the same form, differing only in whether a vacancy is
 * preselected. One piece of state here beats each component managing its own
 * copy of the modal. (The "Over ons" section below them was dropped in the
 * 2026-10-19 meeting.)
 */
export function JobsContent() {
  const [applyingTo, setApplyingTo] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  function openFor(vacancyKey: string | null) {
    setApplyingTo(vacancyKey);
    setOpen(true);
  }

  return (
    <>
      <JobsList onApply={(vacancyKey) => openFor(vacancyKey)} />
      <JobsSpontaneous onApply={() => openFor(null)} />
      <JobsWhy />

      <ApplicationModal
        // Remounts per vacancy so the <select> picks up its new defaultValue —
        // an uncontrolled field ignores a changed default otherwise.
        key={applyingTo ?? "spontaneous"}
        open={open}
        onClose={() => setOpen(false)}
        vacancyKey={applyingTo ?? undefined}
      />
    </>
  );
}
