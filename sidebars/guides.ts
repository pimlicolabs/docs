export const gettingStartedSidebar = [
	{
		text: "Overview",
		link: "/guides/getting-started",
	},
	{
		text: "Supported Chains",
		link: "/guides/supported-chains",
	},
	{
		text: "Pricing",
		link: "/guides/pricing",
	},
	{
		text: "Why Pimlico",
		items: [
			{
				text: "For Startups",
				link: "/guides/why-pimlico/startups",
			},
			{
				text: "For Enterprise",
				link: "/guides/why-pimlico/enterprise",
			},
			{
				text: "Migrating from Stackup",
				link: "/guides/stackup-migration",
			},
		],
	},
];

export const eip7702Sidebar = [
	{
		text: "Overview",
		link: "/guides/eip7702",
	},
	{
		text: "Quickstart",
		link: "/guides/eip7702/demo",
	},
	{
		text: "ERC-4337 vs EIP-7702",
		link: "/guides/eip7702/erc4337-vs-eip7702",
	},
	{
		text: "External wallets",
		link: "/guides/eip7702/external",
	},
	{
		text: "FAQs",
		link: "/guides/eip7702/faqs",
	},
];

export const tutorialSidebar = [
	{
		text: "Send your first gasless transaction",
		link: "/guides/tutorials/tutorial-1",
	},
	{
		text: "Batch multiple transactions from a smart account",
		link: "/guides/tutorials/send-transaction",
	},
	{
		text: "Submit a user operation with an ERC-20 Paymaster",
		link: "/guides/tutorials/tutorial-2",
	},
];

export const testingSidebar = [
	{
		text: "Docker",
		link: "/guides/how-to/testing/docker",
	},
	{
		text: "Prool",
		link: "/guides/how-to/testing/prool",
	},
];

export const debuggingSidebar = [
	{
		text: "Using Tenderly",
		link: "/guides/how-to/debugging/user-operations",
	},
	{
		text: "Dropped user operations",
		link: "/guides/how-to/debugging/dropped-user-operations",
	},
];

export const accountsSidebar = [
	{
		text: "EntryPoint support",
		link: "/guides/how-to/accounts/support",
	},
	{
		text: "Account types comparison",
		link: "/guides/how-to/accounts/comparison",
	},
	{
		text: "Safe",
		link: "/guides/how-to/accounts/use-safe-account",
	},
	{
		text: "Safe (multiple signers)",
		link: "/guides/how-to/accounts/use-safe-account-with-multiple-signers",
	},
	{
		text: "Kernel",
		link: "/guides/how-to/accounts/use-kernel-account",
	},
	{
		text: "MetaMask Smart Accounts",
		link: "/guides/how-to/accounts/use-metamask-account",
	},
	{
		text: "Coinbase Wallet",
		link: "/guides/how-to/accounts/use-coinbase-account",
	},
	{
		text: "Simple Account",
		link: "/guides/how-to/accounts/use-simple-account",
	},
	{
		text: "Thirdweb",
		link: "/guides/how-to/accounts/use-thirdweb-account",
	},
	{
		text: "Trust Wallet",
		link: "/guides/how-to/accounts/use-trustwallet-account",
	},
	{
		text: "Biconomy Nexus",
		link: "/guides/how-to/accounts/use-nexus-account",
	},
	{
		text: "Alchemy Light Account",
		link: "/guides/how-to/accounts/use-light-account",
	},
	{
		text: "Use an ERC-7579 compatible smart account",
		link: "/guides/how-to/accounts/use-erc7579-account",
	},
];

export const verifyingPaymasterSidebar = [
	{
		text: "Sponsor transaction fees on any chain",
		link: "/guides/how-to/paymasters/sponsor-transaction-fees",
	},
	{
		text: "Extending sponsorship duration",
		link: "/guides/how-to/paymasters/extending-sponsorship-duration",
	},
	{
		text: "Sponsor conditionally",
		link: "/guides/how-to/paymasters/conditional-sponsoring",
	},
	{
		text: "Use sponsorship policies",
		link: "/guides/how-to/sponsorship-policies",
	},
	{
		text: "Sponsorship policy webhooks",
		link: "/guides/how-to/sponsorship-policies/webhook",
	},
];

export const gasSponsorshipSidebar = [
	{
		text: "Verifying Paymaster",
		items: verifyingPaymasterSidebar,
	},
	{
		text: "ERC-20 Paymaster",
		items: [
			{
				text: "Use the ERC-20 Paymaster",
				link: "/guides/how-to/erc20-paymaster/how-to/use-paymaster",
			},
			{
				text: "Use the ERC-20 Paymaster (with unlimited token approvals)",
				link: "/guides/how-to/erc20-paymaster/how-to/use-paymaster-with-unlimited-approval",
			},
			{
				text: "Estimate token cost and cost in USD",
				link: "/guides/how-to/erc20-paymaster/how-to/calculate-costs",
			},
			{
				// The overview and token list live in the reference (the /guides
				// copies point their canonical there); labelled so the jump to the
				// References sidebar is expected.
				text: "Reference: overview and supported tokens",
				link: "/references/paymaster/erc20-paymaster",
			},
		],
	},
	{
		text: "Boosted Sponsorships",
		items: [
			{
				text: "Use Boosted Sponsorships",
				link: "/guides/boosted-paymaster/use-boosted-paymaster",
			},
		],
	},
	{
		text: "Gas Programs",
		items: [
			{
				text: "Create a gas program",
				link: "/guides/how-to/gas-programs/gas-program",
			},
			{
				text: "Claim a gas grant",
				link: "/guides/how-to/gas-programs/claim",
			},
			{
				text: "Use the claimed grant",
				link: "/guides/how-to/gas-programs/use",
			},
		],
	},
	{
		text: "Solana",
		link: "/guides/how-to/solana",
		items: [
			{
				text: "Set up a Kora fee payer",
				link: "/guides/how-to/solana/kora-fee-payer",
			},
			{
				text: "Supported Tokens",
				link: "/guides/how-to/solana/supported-tokens",
			},
			{
				text: "Gas Sponsorships",
				link: "/guides/how-to/solana/verifying-sponsorship",
			},
			{
				text: "SPL Token Sponsorships",
				link: "/guides/how-to/solana/token-sponsorship",
			},
			{
				text: "Phantom and Other Wallets",
				link: "/guides/how-to/solana/external-wallets",
			},
			{
				text: "Privy",
				link: "/guides/how-to/solana/privy",
			},
		],
	},
];

export const productionSidebar = [
	{
		text: "Protect API keys",
		link: "/guides/how-to/security/protect-api-keys",
	},
	{
		text: "Testing",
		items: testingSidebar,
	},
	{
		text: "Debugging",
		items: debuggingSidebar,
	},
];

export const socialLoginSignersSidebar = [
	{
		text: "Dynamic",
		link: "/guides/how-to/signers/dynamic",
	},
	{
		text: "Privy",
		link: "/guides/how-to/signers/privy",
	},
	{
		text: "Privy smart wallets (dashboard setup)",
		link: "/guides/how-to/integrations/privy",
	},
	{
		text: "Magic",
		link: "/guides/how-to/signers/magic",
	},
	{
		text: "Web3Auth",
		link: "/guides/how-to/signers/web3auth",
	},
	{
		text: "Openfort",
		link: "/guides/how-to/signers/openfort",
	},
	{
		text: "Para",
		link: "/guides/how-to/signers/para",
	},
	{
		text: "Particle Network",
		link: "/guides/how-to/signers/particle-network",
	},
	{
		text: "Lit Protocol",
		link: "/guides/how-to/signers/lit-protocol",
	},
];

export const keyManagementSignersSidebar = [
	{
		text: "Turnkey",
		link: "/guides/how-to/signers/turnkey",
	},
	{
		text: "Fireblocks",
		link: "/guides/how-to/signers/fireblocks",
	},
	{
		text: "DFNS",
		link: "/guides/how-to/signers/dfns",
	},
];

export const passkeySignersSidebar = [
	{
		text: "Passkey (WebAuthn) signer",
		link: "/guides/how-to/signers/passkey",
	},
	{
		text: "Passkey (WebAuthn) server",
		link: "/guides/how-to/signers/passkey-server",
	},
];

export const signersSidebar = [
	{
		text: "Social login",
		link: "/guides/how-to/signers/social-logins",
		items: socialLoginSignersSidebar,
	},
	{
		text: "Passkey",
		items: passkeySignersSidebar,
	},
	{
		text: "Key management",
		items: keyManagementSignersSidebar,
	},
];

export const sendingTransactionsSidebar = [
	{
		text: "Send in parallel",
		link: "/guides/how-to/parallel-transactions",
	},
	{
		text: "Send with the lowest latency",
		link: "/guides/how-to/send-low-latency-user-operations",
	},
];

export const paymentsSidebar = [
	{
		text: "Send USDC without ETH",
		link: "/guides/how-to/payments/send-usdc-without-eth",
	},
	{
		text: "Accept USDC from an EOA",
		link: "/guides/how-to/payments/accept-usdc-from-eoa",
	},
	{
		text: "Send gasless remittances",
		link: "/guides/how-to/payments/remittances",
	},
	{
		text: "Send payouts at scale",
		link: "/guides/how-to/payments/payouts",
	},
	{
		text: "Batch an approve and a swap",
		link: "/guides/how-to/batch-approve-and-swap",
	},
	{
		text: "Swap without ETH",
		link: "/guides/how-to/payments/swap-without-eth",
	},
	{
		text: "Pay gas from the swapped token",
		link: "/guides/how-to/payments/pay-gas-from-swapped-token",
	},
];

export const fastBridgeSidebar = [
	{
		text: "Overview",
		link: "/guides/how-to/fast-bridge",
	},
	{
		text: "Examples",
		items: [
			{
				text: "Bridge to a recipient",
				link: "/guides/how-to/fast-bridge/bridge-tokens",
			},
			{
				text: "Bridge and call",
				link: "/guides/how-to/fast-bridge/bridge-and-call",
			},
			{
				text: "Bridge to and from Solana",
				link: "/guides/how-to/fast-bridge/bridge-from-solana",
			},
			{
				text: "Bridge from BSC",
				link: "/guides/how-to/fast-bridge/bridge-with-permit2",
			},
		],
	},
	{
		text: "Check a bridge's status",
		link: "/guides/how-to/fast-bridge/track-request",
	},
	{
		// Routes, limits and the request lifecycle live in the reference;
		// labelled so the jump to the References sidebar is expected.
		text: "Reference: chains, limits and lifecycle",
		link: "/references/fast-bridge",
	},
];

export const agentsSidebar = [
	{
		text: "Pay gas for AI agents",
		link: "/guides/how-to/agents/pay-gas-for-ai-agents",
	},
];

export const conceptualSidebar = [
	{
		text: "Account Abstraction (ERC-4337)",
		link: "/guides/conceptual/account-abstraction",
	},
	{
		text: "ERC-4337 gas overhead",
		link: "/guides/conceptual/erc-4337-gas-overhead",
	},
	{
		text: "Front-running protection",
		link: "/guides/conceptual/front-running-protection",
	},
	{
		text: "Solana fee sponsorship",
		link: "/guides/conceptual/solana-fee-sponsorship",
	},
	{
		text: "Gasless stablecoin payments",
		link: "/guides/conceptual/gasless-stablecoin-payments",
	},
	{
		text: "Stablecoin mass payouts",
		link: "/guides/conceptual/stablecoin-mass-payouts",
	},
	{
		text: "Gasless swaps",
		link: "/guides/conceptual/gasless-swaps",
	},
	{
		text: "AI agent gas fees",
		link: "/guides/conceptual/ai-agent-gas-fees",
	},
	{
		text: "Approve and swap in one transaction",
		link: "/guides/conceptual/approve-and-swap-in-one-transaction",
	},
	{
		text: "EIP-7702",
		link: "/guides/eip7702",
		items: eip7702Sidebar,
	},
];

export const guidesSidebar = [
	{
		text: "Getting started",
		link: "/guides/getting-started",
		items: gettingStartedSidebar,
	},
	{
		text: "Concepts",
		items: conceptualSidebar,
	},
	{
		text: "Tutorials",
		link: "/guides/tutorials",
		items: tutorialSidebar,
	},
	{
		text: "Sending user operations",
		items: sendingTransactionsSidebar,
	},
	{
		text: "Payments",
		items: paymentsSidebar,
	},
	{
		text: "Fast Bridge",
		link: "/guides/how-to/fast-bridge",
		items: fastBridgeSidebar,
	},
	{
		text: "AI agents",
		items: agentsSidebar,
	},
	{
		text: "Gas Sponsorship",
		items: gasSponsorshipSidebar,
	},
	{
		text: "Signers",
		link: "/guides/how-to/signers",
		items: signersSidebar,
	},
	{
		text: "Smart Accounts",
		items: accountsSidebar,
	},
	{
		text: "Production",
		items: productionSidebar,
	},
];
