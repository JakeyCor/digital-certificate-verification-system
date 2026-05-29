# Digital Certificate Verification System

A blockchain DApp for issuing and verifying digital certificates on the Ethereum Sepolia test network, built with Solidity, Hardhat, Ethers.js and React.

## Prerequisites

- Node.js installed
- A Wallet Browser extension (MetaMask recommended)
- A funded Sepolia wallet (see below)

## Environment Setup

Create a `.env` file in the project root with your network RPC URL and deployer private key:

```
SEPOLIA_RPC_URL=https://your-rpc-url-here
PRIVATE_KEY=your-wallet-private-key
```

## Getting Testnet Funds

This project runs on the Sepolia test network. To deploy contracts you will need Sepolia ETH, which you can mine for free using the PoW Faucet:

https://sepolia-faucet.pk910.de

## Installation and Running Locally

Install root dependencies:

```bash
npm install
```

Deploy the contracts to Sepolia:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

Copy the deployed contract addresses into `frontend/src/App.jsx`.

Start the frontend:

```bash
cd frontend
npm run dev
```

Open the local URL shown in your terminal, connect MetaMask to the Sepolia network, and you are ready to issue and verify certificates.
