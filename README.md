# AXIOLEDGER ($AXQ) — Monorepo

> **500,000 LOC · Hub & 4 Pillars · BSL-1.1 Core · MIT/Apache-2.0 SDKs**

The canonical monorepo for the **AXIOLEDGER** protocol — a high-performance, privacy-preserving, multi-chain financial operating system.
Managed with [Turborepo](https://turbo.build) + [pnpm workspaces](https://pnpm.io/workspaces).

---

## 📐 Architecture: Financial OS and 6-Layer Monorepo

The intended dependency direction is top-down: applications may use shared packages,
but shared packages must not depend on apps. Packages may depend on other shared
packages; services and on-chain projects are separate deployable areas.

```
axioledger/                                        (repository root)
│
│  ╔══════════════════════════════════════════════════════════╗
│  ║  LAYER 0 — KERNEL  (libraries/)                         ║
│  ║  Foundation primitives. Zero internal cross-deps.        ║
│  ╠══════════════════════════════════════════════════════════╣
│  ║                                                          ║
├──║── libraries/                                             ║
│  ║   ├── core/            tslib · lodash                   ║
│  ║   ├── validation/      zod                              ║
│  ║   ├── network/         axios + zod                      ║
│  ║   ├── ui-runtime/      react (peer)                     ║
│  ║   ├── server-runtime/  express · helmet · cors          ║
│  ║   └── cli-engine/      commander · inquirer · chalk     ║
│  ╚══════════════════════════════════════════════════════════╝
│
│  ╔══════════════════════════════════════════════════════════╗
│  ║  LAYER 1 — DOMAIN PACKAGES  (packages/)                 ║
│  ║  Depend on libraries/*. Never depend on apps/            ║
│  ╠══════════════════════════════════════════════════════════╣
│  ║                                                          ║
├──║── packages/                                              ║
│  ║   │                                                      ║
│  ║   ├── ── New Architecture Packages ──                   ║
│  ║   ├── frontend/        ui-runtime + network             ║
│  ║   ├── backend/         server-runtime + validation      ║
│  ║   ├── cli/             cli-engine + core  [bin: axq]    ║
│  ║   ├── docs/            frontend + cli-engine            ║
│  ║   ├── css/             CSS helpers (not token authority) ║
│  ║   ├── testing/         core + server-runtime            ║
│  ║   ├── mobile/          ui-runtime + network             ║
│  ║   ├── frameworks/      core + validation (plugin sys)   ║
│  ║   ├── iot/             network + validation (MQTT)      ║
│  ║   ├── robotics/        math + iot (HAL / kinematics)    ║
│  ║   ├── math/            core (Vec/Mat/fixed-point)       ║
│  ║   │                                                      ║
│  ║   └── ── Domain SDKs (existing) ──                      ║
│  ║       ├── axq-sdk/         @axioledger/axq-sdk          ║
│  ║       ├── evm-interop/     ABI codegen + wagmi hooks    ║
│  ║       ├── ans-resolver/    ANS domain resolver SDK      ║
│  ║       ├── zkp-crypto-lib/  ZK proof Wasm bindings       ║
│  ║       ├── swift-bridge/    SWIFT ↔ on-chain bridge      ║
│  ║       ├── swift-adapter/   SWIFT Alliance SDK           ║
│  ║       ├── sdk-swift/       High-level SWIFT SDK         ║
│  ║       ├── sdk-internal/    Internal builders + events   ║
│  ║       ├── merchant-sdk/    Payment gateway SDK          ║
│  ║       ├── core-sdk/        Solana + EVM Web3 wrapper    ║
│  ║       ├── ui-kit/          Legacy AXVN UI compatibility ║
│  ║       ├── types/           Shared TS interfaces         ║
│  ║       ├── config/          RPC endpoints + IDs          ║
│  ║       ├── db/              Database adapters            ║
│  ║       ├── swift/           SWIFT SDK (legacy)            ║
│  ║       └── contracts/       Reusable EVM contracts        ║
│  ╚══════════════════════════════════════════════════════════╝
│
│  ╔══════════════════════════════════════════════════════════╗
│  ║  LAYER 2 — DESIGN SYSTEM  (design-system/)              ║
│  ║  Canonical AXIOLEDGER tokens and UI components           ║
│  ╠══════════════════════════════════════════════════════════╣
│  ║                                                          ║
├──║── design-system/                                         ║
│  ║   ├── src/components/   Shared AXIOLEDGER components     ║
│  ║   ├── tokens/           colors · typography · spacing   ║
│  ║   └── .storybook/       Interactive component docs      ║
│  ╚══════════════════════════════════════════════════════════╝
│
│  ╔══════════════════════════════════════════════════════════╗
│  ║  LAYER 3 — APPLICATIONS  (apps/)                        ║
│  ║  User-facing; may depend on any lower layer              ║
│  ╠══════════════════════════════════════════════════════════╣
│  ║                                                          ║
├──║── apps/                                                   ║
│  ║   ├── shell/               wikialisalabs OS launcher     ║
│  ║   ├── app-web/              Mobile-first PWA (main)     ║
│  ║   ├── axiopass-wallet/      Passkey smart wallet (PWA)  ║
│  ║   ├── axq-governance-ui/    DAO voting + treasury       ║
│  ║   ├── dao-portal/           DAO governance portal       ║
│  ║   ├── kpx-dex-frontend/     KPX DEX (gasless swaps)    ║
│  ║   ├── kyc-portal/           KYC officer dashboard       ║
│  ║   ├── merchant-portal/      Merchant management UI      ║
│  ║   ├── pay-portal/           Checkout / POS terminal     ║
│  ║   ├── id-fiat-gateway/      eKYC + Fiat on/off-ramp    ║
│  ║   ├── explorer-vnkrscan/    Block explorer + PoR        ║
│  ║   ├── swap-dex/             DEX AMM + analytics         ║
│  ║   ├── holding-admin-portal/ Holding admin (IP, capital) ║
│  ║   ├── sandbox-dashboard/    Developer + school sandbox  ║
│  ║   ├── digital-twin-engine/  Digital twin / AI Labs      ║
│  ║   └── website/              Project website              ║
│  ╚══════════════════════════════════════════════════════════╝
│
│  ╔══════════════════════════════════════════════════════════╗
│  ║  LAYER 4 — PROTOCOL NODES  (core-nodes/)                ║
│  ║  Validator + sequencer — FFI bindings, non-JS stubs      ║
│  ╠══════════════════════════════════════════════════════════╣
│  ║                                                          ║
├──║── core-nodes/                                            ║
│  ║   ├── valiprecision-node/   VPX Oracle price daemon     ║
│  ║   └── sequentichain-node/   SQX L2 sequencer + rollup  ║
│  ╚══════════════════════════════════════════════════════════╝
│
│  ╔══════════════════════════════════════════════════════════╗
│  ║  LAYER 5 — ON-CHAIN  (smart-contracts/ + programs/)     ║
│  ║  Solidity/Foundry + Solana Anchor Rust                   ║
│  ╠══════════════════════════════════════════════════════════╣
│  ║                                                          ║
├──║── smart-contracts/                                       ║
│  ║   ├── axioledger-system/    $AXQ governance + DAO       ║
│  ║   ├── ans-registry/         ANS domain registry         ║
│  ║   ├── kpx-liquidity/        AMM router + LP pools       ║
│  ║   └── vrq-circuits/         ZK circuits + passkey       ║
│  ║                                                          ║
├──║── programs/   (Solana Anchor)                            ║
│  ║   ├── VNKR-amm-swap/        x*y=k AMM with fee tiers   ║
│  ║   ├── VNKR-mint-governance/ Controlled token minting    ║
│  ║   ├── VNKR-p2p-escrow/      P2P fiat↔token escrow      ║
│  ║   ├── VNKR-swift-bridge/    SWIFT ↔ Solana bridge      ║
│  ║   └── VNKR-treasury-rbs/    DAO treasury + RBS          ║
│  ╚══════════════════════════════════════════════════════════╝
│
│  ┌──────────────────────────────────────────────────────────┐
│  │  SERVICES  (services/)  — Backend microservices           │
│  ├──────────────────────────────────────────────────────────┤
├──┤  services/                                                │
│  │  ├── api-gateway/          Auth · rate-limit · audit log │
│  │  ├── fiat-connector-api/   Bank webhook · Fiat matching  │
│  │  ├── swift-gateway/        SWIFT MGW proxy · LAU auth    │
│  │  ├── swift-chain-bridge/   Blockchain relayer            │
│  │  ├── swift-server/         SWIFT server binary / bin     │
│  │  ├── indexer-subgraph/     Helius/Subgraph indexer       │
│  │  ├── otc-liquidity-engine/ OTC institutional liquidity   │
│  │  ├── role-engine/          RBAC / on-chain roles         │
│  │  ├── mock-mgw/             Mock SWIFT MGW (dev/test)     │
│  │  └── dune-alert-bots/      Telegram / Discord analytics  │
│  └──────────────────────────────────────────────────────────┘
│
│  ┌──────────────────────────────────────────────────────────┐
│  │  TOOLING  (tooling/)  — Build, deploy, scripts            │
│  ├──────────────────────────────────────────────────────────┤
├──┤  tooling/                                                 │
│  │  ├── deploy/               Docker · K8s · Nginx · Terraform │
│  │  ├── scripts/              localnet · brand apply · PKI  │
│  │  ├── ssl/                  TLS certificates              │
│  │  └── github-push.sh        CI release push script        │
│  └──────────────────────────────────────────────────────────┘
│
│  ┌──────────────────────────────────────────────────────────┐
│  │  TESTS  (tests/)  — Integration & E2E test suites         │
│  ├──────────────────────────────────────────────────────────┤
├──┤  tests/                                                   │
│  │  └── e2e/                  Playwright · Jest E2E suites  │
│  └──────────────────────────────────────────────────────────┘
│
│  ┌──────────────────────────────────────────────────────────┐
│  │  DOCUMENTATION  (docs/) — Specifications and archive     │
│  ├──────────────────────────────────────────────────────────┤
├──┤  docs/                                                   │
│  │  └── archive/             Historical plans and reviews   │
│  └──────────────────────────────────────────────────────────┘
│
│  ┌──────────────────────────────────────────────────────────┐
│  │  INFRA  (infra/)  — Platform configuration & docs         │
│  ├──────────────────────────────────────────────────────────┤
└──┤  infra/                                                   │
   │  ├── core/                 API · banking · genesis · SDK │
   │  ├── asset/                Brand assets, icons, fonts    │
   │  ├── audit/                UI audit reports & screenshots│
   │  └── logs/                 Deployment / runtime logs     │
   └──────────────────────────────────────────────────────────┘
```

### Financial operating system responsibilities

The six numbered layers above describe code and dependency boundaries. The OS
analogy below is a second view of those same directories, not a new dependency
rule:

| OS layer | axioledger directories | Responsibility |
|---|---|---|
| **Hardware & network** | `core-nodes/`, `smart-contracts/`, `programs/` | Validator/sequencer and EVM/Solana execution provide ledger state and consensus. |
| **Kernel & system calls** | `libraries/`, `packages/` | Shared runtimes, SDKs and interop APIs standardize access to chain, identity and financial resources. |
| **System services & daemons** | `services/`, `infra/`, `tooling/` | Gateways, connectors, indexers, operational infrastructure and deployment tools run and maintain services. |
| **Desktop, shell & userland** | `design-system/`, `apps/` | The design system supplies shared UI tokens/components; apps provide wallet, governance, explorer and other user-facing experiences. |

`design-system/` is the canonical source for shared UI tokens and components.
`packages/css/` remains a CSS utility package, while `packages/ui-kit/` is a
legacy AXVN UI library whose consumers should migrate before it is retired.
`infra/core/sdk/` is a separately managed npm workspace, not part of the root
pnpm workspace.

### Directory and document boundaries

The six numbered layers describe code dependency roles. `services/`, `core-nodes/`,
`smart-contracts/`, and `programs/` are separate runtime/on-chain areas; `tooling/`,
`tests/`, `infra/`, and `docs/` are support areas, not additional dependency layers.

- `design-system/` (`@axioledger/axio-design-system`) is the canonical AXIOLEDGER
  design system for shared tokens and components. `packages/css/` supplies CSS
  helpers and is not a competing token source.
- `packages/ui-kit/` is a separate legacy AXVN component library still imported by
  existing apps. It is **not** a re-export of `design-system/`; migrate its consumers
  before removing it. New AXIOLEDGER UI should use `@axioledger/axio-design-system`.
- `packages/contracts/` contains reusable EVM contracts; `smart-contracts/` contains
  protocol-level Foundry projects; `programs/` contains Solana/Anchor projects.
  `packages/` is shared code (SDKs, domain and platform packages), not a home for
  services or deployment tooling.
- pnpm/Turbo workspaces are Node packages with `package.json`. Rust programs and
  test directories are not pnpm workspaces; E2E suites live at `tests/e2e/`.

Root-level documents have different authority:

| Files | Role |
|---|---|
| `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE` | Maintained project and contribution guidance |
| `ADVISOR-REPORT.md`, `AUDIT-REPORT.md`, `PROGRESS-REPORT.md` | Historical reports dated 2026-09-03; snapshots, not live project status |
| `IDENTITY-DECLARATION.md`, `identity-declaration.json` | Paired human-readable and machine-readable identity declarations; changing signed JSON requires an authorized re-signing |
| `CONTRIBUTING-FORK.md` | Contribution workflow for personal and organization forks |
| `promd.md`, `.bobignore` | Agent/tool-specific prompt and ignore configuration; not canonical architecture documentation |

Use the maintained project guidance and current workspace manifests/configuration for
operational instructions. Historical reports and declarations do not override them.

---

## 🏛️ 5-Organisation Governance

The canonical GitHub repository is `wikialisalabs/axioledger`. The organizations
below describe protocol pillars, not the repository-hosting organization.
Repository maintainer: `@thuhuong`. The signed identity declaration is retained
as-is and remains the source for its existing legal authorship claims.

| Org | Pillar | Token | Scope |
|---|---|---|---|
| `axioledger` | Hub (Core) | `$AXQ` | Governance, DAO, Treasury, Genesis |
| `veraciphers` | Security & ZK-DID | `$VRQ` | ZK-Circuits, DID, Axiopass Wallet, Design System |
| `kinetoprotocol` | DeFi Liquidity | `$KPX` | AMM Router, Bridge, RWA Logic, DEX Frontend |
| `valiprecision` | Oracle Network | `$VPX` | Price Feeds, Consensus Engine, P2P Client |
| `sequentichain` | Scaling Layer | `$SQX` | L2 Execution, SVM Rollup, AF_XDP Bypass |

---

## 🧱 Dependency Graph (Kernel → Packages → Consumers)

```mermaid
flowchart LR
  subgraph L0["Layer 0 — Kernel (libraries/)"]
    core["core<br/>tslib · lodash"]
    valid["validation<br/>zod"]
    net["network<br/>axios · zod"]
    ui["ui-runtime<br/>React"]
    srv["server-runtime<br/>Express · Helmet"]
    cli["cli-engine<br/>commander · chalk"]
  end

  subgraph L1["Layer 1 — Domain Packages (packages/)"]
    types["project-types"]
    config["project-config"]
    db["project-db"]
    coreSdk["core-sdk"]
    contracts["project-contracts"]
    merchantSdk["merchant-sdk"]
    swiftAdapter["swift-adapter"]
    sdkInternal["sdk-internal"]
    swiftSdk["sdk-swift"]
    swiftInternal["swift-sdk-internal"]
    uiKit["ui-kit (legacy)"]
    axqSdk["axq-sdk"]
    otherProtocolSdk["evm-interop · ans-resolver<br/>zkp-crypto-lib"]

    frontend --> ui
    frontend --> net
    backend  --> srv
    backend  --> valid
    pkgcli["cli"]  --> cli
    pkgcli  --> core
    math    --> core
    iot     --> net
    iot     --> valid
    robotics --> math
    robotics --> iot
    mobile  --> ui
    mobile  --> net
    frameworks --> core
    frameworks --> valid
    docs["docs"] --> frontend
    docs --> cli
    testing["testing"] --> core
    testing --> srv
    css["css"] --> frontend

    db --> types
    coreSdk --> types
    coreSdk --> config
    contracts --> types
    contracts --> config
    merchantSdk --> types
    merchantSdk --> config
    swiftAdapter --> types
    swiftAdapter --> config
    sdkInternal --> types
    sdkInternal --> config
    sdkInternal --> swiftAdapter
    swiftInternal --> types
    swiftInternal --> config
  end

  subgraph L2["Layer 2 — Design System (design-system/)"]
    ds["design-system"]
  end

  subgraph L3["Layer 3 — Consumers & Deployables"]
    modernApps["axiopass-wallet · axq-governance-ui"]
    shell["apps/shell"]
    legacyApps["Apps using legacy shared packages"]
    otherApps["Other apps"]
    services["services/*"]
    nodes["core-nodes/*"]
    onchain["smart-contracts/* · programs/*"]

    modernApps --> ds
    modernApps --> axqSdk
    shell --> ds
    legacyApps --> uiKit
    legacyApps --> coreSdk
    legacyApps --> contracts
    legacyApps --> swiftSdk
    legacyApps --> sdkInternal
    legacyApps --> merchantSdk
    legacyApps --> types
    legacyApps --> config
    services --> db
    services --> types
    services --> config
    services --> coreSdk
    services --> swiftAdapter
  end
```

Solid arrows represent declared `workspace:*` dependencies in package manifests;
for grouped app and service nodes they show the union of dependencies, not that
every member uses every package. The design system declares React as a peer
dependency, not `ui-runtime`; its consuming apps declare the design-system
dependency directly. `services/`, `core-nodes/`, `smart-contracts/`, and
`programs/` are deployable/runtime or on-chain areas, not all connected by
workspace package edges: their API, RPC, and chain interactions are outside this
build-dependency graph. Turbo's `^build` follows the declared package dependency
graph.

---

## 🚀 Quick Start

### Prerequisites

```bash
node >= 20.0.0
pnpm >= 9.0.0
foundry (forge, cast, anvil) — https://getfoundry.sh
```

### Install

```bash
git clone https://github.com/wikialisalabs/axioledger.git
cd axioledger
pnpm install
```

### Build all

```bash
pnpm build
```

### Test all

```bash
pnpm test
pnpm test:e2e        # Jest E2E (tests/e2e/)
pnpm test:e2e:pw     # Playwright
```

### wikialisalabs OS shell

```bash
pnpm --filter @wikialisalabs/os-shell dev
# → http://localhost:3021
```

The shell launches all userland apps and exposes the configured RPC, API gateway
and node health states. See [apps/shell/README.md](./apps/shell/README.md) for
endpoint and app URL settings.

### Localnet

```bash
pnpm localnet        # bash tooling/scripts/localnet-setup.sh
```

### Run a specific workspace

```bash
pnpm --filter kpx-dex-frontend dev
pnpm --filter @axioledger/axq-sdk build
pnpm --filter axioledger-system forge test
```

---

## 🗺️ 7-Phase Execution Roadmap

### Phase 1 — Ideation & Positioning ✅
- [x] Define Hub & 4 Pillars architecture
- [x] Allocate 500k LOC across 14 workspaces
- [x] Establish BSL-1.1 (core) / MIT (SDK) licensing strategy
- [x] Register 5 GitHub organisations + ANS namespaces

### Phase 2 — Planning & Architecture ✅
- [x] Turborepo monorepo scaffold (`turbo.json`, `pnpm-workspace.yaml`)
- [x] Tokenomics: 500B $AXQ allocation model
- [x] ANS domain plan: `.axq` `.vpx` `.sqx` `.kpx` `.vrq`
- [ ] Smart contract DAO architecture (Quadratic Voting + Guardian Council)

### Phase 3 — Roadmap & Governance 🔄
- [x] Parallel execution tracks (Foundation / DeFi / Scaling)
- [x] Milestone 1 (Localnet): docker-compose + cargo test
- [ ] DAO Contracts: Quadratic Voting, Time-Lock (7d), Escape Hatch
- [ ] Guardian Council (5 seats, 4/5 veto)

### Phase 4 — Building Infrastructure ✅
- [x] Design System published → `@veraciphers/axio-design-system@4.0.0`
- [x] `VRQPasskeyValidator` deployed → Sepolia
- [x] `KPXRouterGateway` CI pipeline → green
- [x] VPX Oracle node implemented + tested
- [ ] Internal PKI: Root CA + 5 Intermediate CAs for ANS domains
- [ ] RBAC/IAM: SysAdmin / Node Operator / Treasury Engine roles

### Phase 5 — Harvesting & Integration 🔄
- [x] `@axioledger/axq-sdk` v0.2.0 — real viem calls to AXQToken + ANSRegistry
- [x] `@axioledger/evm-interop` v0.2.0 — full ABI catalogue + wagmi hooks
- [x] `axq-governance-ui` — wired to AXQGovernance: propose / castVote / execute
- [x] `axiopass-wallet` — VRQPasskeyValidator install + P256 key extraction
- [ ] AMM liquidity pools + Emission Controller
- [ ] Cross-chain bridge (KPX ↔ SQX)
- [ ] RWA Treasury activation

### Phase 6 — Testing & SecOps ⏳
- [ ] `supply-chain-audit.yml` GitHub Actions
- [ ] GPG commit signing enforcement
- [ ] 100k TPS stress test on devnet

### Phase 7 — Success & Endgame 🏆
- [ ] > 600,000 TPS throughput
- [ ] < 100ms soft confirmation latency
- [ ] Nakamoto Coefficient > 50
- [ ] ZK-Proof user data protection: 100%
- [ ] Genesis Block mainnet + Upgrade Authority → DAO

---

## 💰 Tokenomics — 500B $AXQ

| Allocation | % | Amount |
|---|---|---|
| VPX Validator Subsidy | 25% | 125B $AXQ |
| R&D & Protocol Treasury | 30% | 150B $AXQ |
| RWA Backing Reserve | 15% | 75B $AXQ |
| Core Team (4-yr vest) | 12% | 60B $AXQ |
| Strategic Partners | 13% | 65B $AXQ |
| TGE / Public Liquidity | 5% | 25B $AXQ |

---

## 📋 Status Matrix

| Workspace | Status | CI | Testnet |
|---|---|---|---|
| `smart-contracts/axioledger-system` | 🔄 In Progress | — | — |
| `smart-contracts/vrq-circuits` | ✅ v1 on Sepolia | ✅ Green | ✅ Sepolia |
| `smart-contracts/kpx-liquidity` | ✅ v1 scaffold | ✅ Green | ⏳ Pending |
| `core-nodes/valiprecision-node` | ✅ v1 implemented | ✅ Green | ⏳ Pending |
| `core-nodes/sequentichain-node` | ❄️ Frozen (Phase 3) | — | — |
| `packages/axq-sdk` | ✅ v0.2.0 | ✅ Green | N/A |
| `packages/ans-resolver` | ✅ v1 — 85.7% cov. | ✅ Green | N/A |
| `packages/evm-interop` | ✅ v0.2.0 | — | N/A |
| `packages/zkp-crypto-lib` | 🔄 Scaffolded | — | — |
| `design-system` | ✅ v4.0.0 published | ✅ Green | N/A |
| `apps/kpx-dex-frontend` | ✅ Scaffold | 🔄 Running | — |
| `apps/axiopass-wallet` | ✅ v1 — VRQPasskey | — | — |
| `apps/axq-governance-ui` | ✅ v1 — AXQGov | — | — |

---

## 🔐 Security & Licensing

- **Core Protocol** (`smart-contracts/`, `core-nodes/`): [BSL 1.1](./LICENSE) — source-available, no production fork without commercial license
- **SDKs** (`packages/`, `libraries/`): MIT / Apache-2.0
- **Applications** (`apps/`): AGPL-3.0

Security vulnerabilities → [`SECURITY.md`](./SECURITY.md)

---

*Made with ⚡ by the AXIOLEDGER core team.*
