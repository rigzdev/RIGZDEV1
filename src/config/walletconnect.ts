import { createWeb3Modal, defaultConfig } from '@web3modal/ethers/react';

// 1. Get projectId from https://cloud.walletconnect.com
const projectId = '2e0456e75f8bd3ae901b434191b549a6';

// 2. Set chains
const mainnet = {
  chainId: 1,
  name: 'Ethereum',
  currency: 'ETH',
  explorerUrl: 'https://etherscan.io',
  rpcUrl: 'https://cloudflare-eth.com'
};

const solana = {
  chainId: 900,
  name: 'Solana',
  currency: 'SOL',
  explorerUrl: 'https://explorer.solana.com',
  rpcUrl: 'https://api.mainnet-beta.solana.com'
};

// 3. Create modal
const metadata = {
  name: 'Solana Reward Spin',
  description: 'Reward for Solana Users',
  url: 'https://spin.connectwallet.run',
  icons: ['/images/header_logo.svg']
};

createWeb3Modal({
  ethersConfig: defaultConfig({ metadata }),
  chains: [mainnet, solana],
  projectId,
  enableAnalytics: true,
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': '#BF60F2',
    '--w3m-border-radius-master': '16px'
  }
});

export { projectId };
