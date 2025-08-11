# Token Management System UI - Setup Guide

This is a Next.js application that provides a user interface for managing the Stack Bootcamp Token (SBT) smart contract.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- A deployed Stack Bootcamp Token contract
- Stacks wallet (Hiro Wallet recommended)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure your contract**
   
   Edit `src/config/constants.ts` and update the following:
   
   ```typescript
   export const NETWORK_CONFIG = {
     // Use 'testnet' for development, 'mainnet' for production
     NETWORK: 'testnet' as 'testnet' | 'mainnet',
     
     // UPDATE THESE WITH YOUR DEPLOYED CONTRACT DETAILS
     CONTRACT_ADDRESS: 'ST1ABC...', // Your deployed contract address
     CONTRACT_NAME: 'simple-token', // Your contract name
     
     // UPDATE WITH YOUR WALLET ADDRESS (contract deployer)
     CONTRACT_OWNER: 'ST1ABC...', // Your wallet address
   };
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:3000`

## 🔧 Configuration

### Network Settings

The app is configured to work with both testnet and mainnet. Update the `NETWORK` setting in `src/config/constants.ts`:

- **Testnet** (recommended for development): `'testnet'`
- **Mainnet** (for production): `'mainnet'`

### Contract Configuration

You **must** update these values in `src/config/constants.ts`:

1. **CONTRACT_ADDRESS**: The address where your token contract is deployed
2. **CONTRACT_NAME**: The name of your contract (usually 'simple-token')
3. **CONTRACT_OWNER**: Your wallet address (the contract deployer)

### Finding Your Contract Details

After deploying your contract with Clarinet:

1. Check the deployment output for the contract address
2. Use the same wallet address you used for deployment as CONTRACT_OWNER
3. The contract name should match what's in your `Clarinet.toml`

## 🎯 Features

### Wallet Connection
- Connect/disconnect Stacks wallet
- Automatic network detection
- Persistent connection state

### Token Information
- Real-time token name, symbol, and decimals
- Live total supply tracking
- User balance display

### Token Operations
- **Transfer**: Send tokens to other addresses
- **Mint**: Create new tokens (owner only)
- **Burn**: Destroy tokens from your balance

### Security Features
- Owner-only functions are hidden for non-owners
- Transaction confirmations required
- Balance validation for burns
- Loading states during transactions

## 🔗 Wallet Integration

The app uses Stacks Connect for wallet integration:

1. **Install a Stacks Wallet**: [Hiro Wallet](https://wallet.hiro.so/) (recommended)
2. **Switch Networks**: Make sure your wallet is on the same network as your contract
3. **Connect**: Click "Connect Stacks Wallet" in the app

## 🛠 Development

### Project Structure
```
src/
├── app/                 # Next.js app router
├── contexts/           # React contexts (wallet state)
├── utils/              # Contract interaction utilities
└── config/             # Configuration constants
```

### Key Files
- `src/contexts/WalletContext.tsx`: Wallet state management
- `src/utils/contractCalls.ts`: Smart contract interactions
- `src/config/constants.ts`: Configuration settings
- `src/app/page.tsx`: Main UI component

### Building for Production

```bash
npm run build
npm start
```

## 🐛 Troubleshooting

### Common Issues

1. **"Contract not found" errors**
   - Verify CONTRACT_ADDRESS and CONTRACT_NAME in constants.ts
   - Ensure the contract is deployed to the correct network

2. **Wallet connection issues**
   - Check that your wallet is on the correct network
   - Try refreshing the page and reconnecting

3. **Transaction failures**
   - Ensure you have sufficient STX for transaction fees
   - Verify you're the contract owner for mint operations
   - Check that you have sufficient token balance for transfers/burns

### Network Issues

If using testnet:
- Get testnet STX from the [Stacks Testnet Faucet](https://explorer.stacks.co/sandbox/faucet)
- Verify your wallet is connected to testnet

## 📝 Next Steps

To make this production-ready:

1. **Add error handling**: Implement proper error boundaries and user feedback
2. **Add transaction tracking**: Show transaction status and confirmations
3. **Implement loading states**: Better UX during blockchain operations
4. **Add input validation**: Client-side validation before sending transactions
5. **Optimize performance**: Implement caching for contract data

## 🔐 Security Notes

- This is a demo application - add proper security measures for production
- Validate all user inputs
- Implement proper error handling
- Consider adding transaction limits and rate limiting
- Always test thoroughly on testnet before mainnet deployment
