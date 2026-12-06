# wikialisalabs OS shell

The shell is the desktop/launcher layer for the axioledger apps. It does not
replace those apps or proxy their authenticated requests.

```sh
pnpm install
pnpm --filter @wikialisalabs/os-shell dev
```

Open `http://localhost:3021`. The app registry opens each product in its own
tab. Default local development ports are wallet 3000, governance 3001, pay
portal 3002, explorer 3003, KPX DEX 3004, DAO portal 3005, holding admin 3006,
swap DEX 3007, identity/fiat 3008, main app 3010, merchant 3011, sandbox 3012,
KYC 3013 and website 3020. Set the corresponding `NEXT_PUBLIC_APP_*_URL`
variable to override a product URL. The digital-twin-engine package is a
simulation daemon without a browser UI, so it has no default launcher URL; set
`NEXT_PUBLIC_APP_DIGITAL_TWIN_URL` only when a dashboard is available.
`NEXT_PUBLIC_APP_SHELL_URL` is not used; the shell itself runs on port 3021.
When Codespaces forwarding environment variables are available, the registry
uses the corresponding forwarded URL per app port. For production deployments,
set `NEXT_PUBLIC_OS_SHELL_ORIGIN` in the wallet and governance apps to allow
their CSP to frame only the Shell origin; it must be present at image/build time.
Each app also has a `/os/<app-id>` Shell route that embeds its configured URL
in a sandboxed iframe. Same-origin targets open separately to keep them isolated;
applications that disallow framing with their response headers must use the
“Open separately” link. Requests to `/os/<app-id>/<path>` are rewritten only
for IDs with configured registry URLs; this path rewrite does not replace the
iframe route at `/os/<app-id>`.

The system bar reads EIP-1193 wallet accounts without prompting. Connecting or
switching networks is only requested after a user action. The RPC, API gateway
and node indicators make bounded health checks every 30 seconds; configure
`NEXT_PUBLIC_ETHEREUM_RPC_URL`, `NEXT_PUBLIC_SEPOLIA_RPC_URL`,
`NEXT_PUBLIC_LOCALNET_RPC_URL`, `NEXT_PUBLIC_API_GATEWAY_URL`,
`NEXT_PUBLIC_VALIPRECISION_NODE_URL` and
`NEXT_PUBLIC_SEQUENTICHAIN_NODE_URL` to enable them. The localnet endpoint
defaults to `http://127.0.0.1:8545`.

The command palette opens with `Ctrl/Cmd+K`. Network and account changes are
published to same-origin tabs using a typed `wikialisalabs:os-event` browser
event and `BroadcastChannel`; no wallet credentials or private keys are stored.
The selected network changes only after the wallet confirms the chain switch.
