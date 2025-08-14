import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { setupBitteWallet } from '@near-wallet-selector/bitte-wallet';
import { setupMeteorWallet } from '@near-wallet-selector/meteor-wallet';
import { setupMeteorWalletApp } from '@near-wallet-selector/meteor-wallet-app';
import { setupHotWallet } from '@near-wallet-selector/hot-wallet';
import { setupLedger } from '@near-wallet-selector/ledger';
import { setupSender } from '@near-wallet-selector/sender';
import { setupHereWallet } from '@near-wallet-selector/here-wallet';
import { setupNearMobileWallet } from '@near-wallet-selector/near-mobile-wallet';
import { setupWelldoneWallet } from '@near-wallet-selector/welldone-wallet';
import { setupMyNearWallet } from '@near-wallet-selector/my-near-wallet';
import { WalletSelectorProvider } from '@near-wallet-selector/react-hook';
import '@near-wallet-selector/modal-ui/styles.css';

const walletSelectorConfig = {
  network: "testnet",
  createAccessKeyFor: "coinflip.near-examples.testnet",
  modules: [
    setupBitteWallet(),
    setupMeteorWallet(),
    setupMeteorWalletApp({ contractId: "coinflip.near-examples.testnet" }),
    setupHotWallet(),
    setupLedger(),
    setupSender(),
    setupHereWallet(),
    setupNearMobileWallet(),
    setupWelldoneWallet(),
    setupMyNearWallet(),
  ],
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <WalletSelectorProvider config={walletSelectorConfig}>
    <App />
  </WalletSelectorProvider>,
);
