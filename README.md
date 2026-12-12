# Agent Trust Passport for GenLayer

Built by gracetyn.

AI agents claim they finished work. Agent Trust Passport asks GenLayer validators to read public evidence and stamp the claim as Trusted, Partial, or Unverified.

## Live demo

https://commandku.github.io/agent-trust-passport-genlayer/

## Contract

Studio Next chain 61997 contract `0xEDC943E38F084A932FD47260BCE3E5dEc099f7cf`.

Deploy transaction `0x496e970c0971f0fb1bf3c26ea36eb85ee85cee7fbfc82e8bb23b1e94949d8629` reached FINALIZED.

Explorer https://explorer-studio-next.genlayer.com/address/0xEDC943E38F084A932FD47260BCE3E5dEc099f7cf

## How it works

1. Submit an agent name, one completed task claim, and one public HTTPS evidence page.
2. Validators independently fetch the evidence page.
3. An LLM judges delivery from visible evidence only.
4. Consensus stores one public passport stamp.

Stamps are `TRUSTED`, `PARTIAL`, and `UNVERIFIED`.

## Test record

First stamp attempt with the Verdict Desk demo page ended UNDETERMINED and stored no entry.

Retry with the Verdict Desk GitHub page reached FINALIZED and stored entry 0 with stamp UNVERIFIED. Validators reported the fetched GitHub HTML was mostly boilerplate, so the claim could not be verified from that page text. This honest result is part of the product lesson. Raw markdown evidence works better than app shell pages.

## Safety

Testnet only. The contract holds no funds and has no admin role. The web app never asks for a private key.

## Files

`agent_trust_passport.py` is the intelligent contract. `index.html`, `assets/styles.css`, `assets/app.js`, and `assets/live.js` are the public app. The app reads `get_count` and `get_latest` live from Studio Next and prepares `stamp_agent` payloads for Studio.
