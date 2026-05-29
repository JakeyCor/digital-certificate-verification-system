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

Start the frontend:

```bash
cd frontend
npm run dev
```

Open the local URL shown in your terminal. Connect MetaMask to the Sepolia network, then:

1. Click Connect MetaMask and approve the connection
2. Use the Issue Certificate section to create a new certificate by entering a student name, course name and certificate hash
3. Use the Verify Certificate section to check a certificate is valid by entering its ID and hash
4. Use the Access Control section to grant or revoke viewer access to a certificate
5. Use the Certificate Revocation section to revoke a certificate or check its revocation status
