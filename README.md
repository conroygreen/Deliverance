# Deliverance

Decentralized, end-to-end verifiable electronic voting on the blockchain.

## Overview

Deliverance is an open-source electronic voting platform designed to make elections verifiable, tamper-resistant, and privacy-preserving by default. It combines blockchain’s auditability with modern cryptography so voters, candidates, observers, and auditors can independently verify outcomes without compromising ballot secrecy.

Use cases include student unions, professional associations, cooperatives/DAOs, community ballots, and pilot programs for municipal elections where legal frameworks permit.

## Design goals
- End-to-end verifiability: anyone can verify that all cast ballots are included unmodified and tallied correctly.
- Ballot secrecy: protect voter privacy using encryption and zero-knowledge proofs; no one can link a voter to a specific vote.
- Integrity and resilience: prevent double voting, detect tampering, and provide a transparent audit trail.
- Usability and inclusivity: accessible casting experience with clear, verifiable receipts without revealing vote contents.
- Interoperability: modular components that can target different chains and identity systems.
- Governance-ready: support for multiple contests, ranked-choice and plurality races, and configurable eligibility rules.

## Architecture (high level)

Deliverance aims to provide a modular stack:

- Voter Registry: manages eligibility via attestations or decentralized identifiers (DIDs). Can be on-chain or anchored off-chain with proofs.
- Election/Contest Contracts: define election parameters, accepted cryptographic proofs, and event logging for a public bulletin board.
- Ballot Client: web/mobile app that performs client-side encryption, generates zero-knowledge proofs of validity, and submits votes.
- Bulletin Board: append-only log (on-chain events or L2 rollup) containing commitments, encrypted ballots, and audit artifacts.
- Tallying Service: homomorphic aggregation or mixnet-based decryption with threshold keys; produces public proofs of correctness.
- Audit Tools: verify inclusion, proof validity, and final tallies; reproducible from chain data alone.

The blockchain provides data availability, immutability, and broad verifiability. Cryptography provides secrecy and proof of correctness.

## How it works (conceptual)
1. Setup: election authority defines contests, cryptographic parameters, and key shares using threshold cryptography.
2. Registration: eligible voters receive anonymous credentials or nullifier keys, enabling eligibility without revealing identity.
3. Ballot casting: the client encrypts selections and generates a proof (e.g., zk-SNARK) that the ballot is well-formed (valid choices, within limits).
4. Posting: encrypted ballots and proofs are posted to the bulletin board (on-chain), yielding a receipt that proves inclusion but not contents.
5. Tally: either homomorphic tallying (e.g., ElGamal/Paillier) or mixnet + threshold decryption is used; public proofs accompany results.
6. Audit: anyone can verify that all included ballots are valid and the tally matches the posted ciphertexts and proofs.

## Security and privacy notes
- Secret ballot: votes are encrypted client-side; only aggregate results become plaintext after threshold decryption or homomorphic tallying.
- Proofs of validity: zero-knowledge proofs ensure ballots are within allowed ranges without revealing selections.
- Double-vote prevention: nullifiers prevent multiple valid ballots per voter while preserving anonymity.
- Coercion resistance: revoting windows and receipt-freeness patterns reduce coercion/compulsion risk; some threats remain out of scope depending on deployment.
- Transparency: all artifacts needed to verify the election are public and reproducible from the chain’s data.

Important: This repository is in early development and not suitable for binding governmental elections without rigorous security review, formal verification, and jurisdiction-specific compliance.

## Chain compatibility
The reference design targets EVM-compatible blockchains and L2 rollups for cost efficiency and data availability. Other backends (e.g., Cosmos SDK, Substrate) may be supported via adapters.

## Roadmap (early-stage)
- MVP: single-contest plurality election with encrypted ballots and basic inclusion proofs.
- Add ZK validity proofs for selection constraints and non-reusability (nullifiers).
- Threshold key management and ceremony tooling.
- Homomorphic tally or mixnet pipeline with public proofs.
- Support for multiple contests and ranked-choice voting.
- Public audit CLI for end-to-end verification.

## Status
Pre-alpha. Expect rapid iteration and breaking changes while the architecture and interfaces stabilize.

## Frontend (prototype)

A prototype web UI lives in `frontend/` and lets you explore the ballot flow with mock data.

Try it locally:

```bash
cd frontend
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).
## Contributing
Contributions are welcome. Please open an issue to discuss features, cryptographic choices, or deployment models. Security researchers: responsible disclosure is appreciated—please report vulnerabilities privately first.

## License
TBD. Until a license is added, all rights reserved by the authors; please refrain from production use.
