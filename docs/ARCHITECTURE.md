# Architecture

Built by gracetyn.

The contract stores passport entries as JSON. Each entry has id, agent name, task claim, evidence URL, stamp, evidence note, and submitter.

Validators fetch the same public HTTPS evidence page and run the same LLM prompt. Only the stamp field must match for consensus. Evidence notes can differ in wording.

Raw markdown pages are better evidence than JavaScript app shells because validators read fetched text, not rendered screens.
