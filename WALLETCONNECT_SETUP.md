# WalletConnect Setup Instructions

## Getting Your WalletConnect Project ID

To enable wallet connections, you need to get a free Project ID from WalletConnect:

### Step 1: Create a WalletConnect Account
1. Go to [WalletConnect Cloud](https://cloud.walletconnect.com)
2. Click "Sign Up" or "Sign In"
3. Create your account (free)

### Step 2: Create a New Project
1. Once logged in, click "Create New Project"
2. Enter your project details:
   - **Project Name**: Solana Reward Spin (or your preferred name)
   - **Project Type**: App
3. Click "Create"

### Step 3: Get Your Project ID
1. After creating the project, you'll see your **Project ID**
2. Copy this Project ID

### Step 4: Update Your Config
1. Open `src/config/walletconnect.ts`
2. Replace `'YOUR_PROJECT_ID'` with your actual Project ID:

```typescript
const projectId = 'abc123...'; // Your actual project ID here
```

### Step 5: Test the Integration
1. Save the file
2. Click the "Connect Wallet" button on your site
3. The WalletConnect modal should open with wallet options

## Supported Wallets

Your site now supports 300+ wallets including:
- ✅ Phantom
- ✅ MetaMask
- ✅ Trust Wallet
- ✅ Coinbase Wallet
- ✅ Rainbow
- ✅ Ledger
- ✅ And many more!

## Features

- **Multi-chain Support**: Ethereum, Solana, and more
- **Mobile Wallets**: Full support for mobile wallet apps
- **QR Code**: Desktop users can scan with mobile wallets
- **Account Display**: Connected wallet address shown in header
- **Dark Theme**: Matches your site design

## Troubleshooting

If wallets don't appear:
1. Make sure you've added your Project ID
2. Check browser console for errors
3. Ensure you're using HTTPS in production
4. Clear browser cache and reload

## Documentation

For more information, visit:
- [WalletConnect Docs](https://docs.walletconnect.com/)
- [Web3Modal Docs](https://docs.walletconnect.com/web3modal/about)
