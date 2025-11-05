import { useState, useRef, useEffect } from 'react';
import { useWeb3Modal, useWeb3ModalAccount } from '@web3modal/ethers/react';
import './config/walletconnect';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const wheelRef = useRef<HTMLDivElement>(null);

  // WalletConnect hooks
  const { open } = useWeb3Modal();
  const { address, isConnected } = useWeb3ModalAccount();

  useEffect(() => {
    const stored = localStorage.getItem('hasSpun');
    if (stored) {
      setHasSpun(true);
      setIsModalOpen(true);
    }
  }, []);

  const handleFreeSpin = () => {
    if (isSpinning || hasSpun) return;

    setIsSpinning(true);
    if (wheelRef.current) {
      wheelRef.current.style.transition = 'transform 9000ms ease-in-out';
      wheelRef.current.style.transform = 'rotate(1080deg)';

      setTimeout(() => {
        if (wheelRef.current) {
          wheelRef.current.style.transition = 'none';
          wheelRef.current.style.transform = 'rotate(0deg)';
        }
      }, 9000);

      setTimeout(() => {
        setIsModalOpen(true);
        setHasSpun(true);
        localStorage.setItem('hasSpun', 'true');
        setIsSpinning(false);
      }, 10000);
    }
  };

  const handleWalletConnect = async () => {
    await open();
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <img src="/images/header_logo.svg" alt="SOL" className="logo" />
            </div>

            <div className="header-right">
              <div className="social-icons">
                <button type="button" className="social-icon" onClick={() => {}}>
                  <img src="/images/header_twitter.svg" alt="Twitter" />
                </button>
                <button type="button" className="social-icon" onClick={() => {}}>
                  <img src="/images/header_tg.svg" alt="Telegram" />
                </button>
                <button type="button" className="social-icon" onClick={() => {}}>
                  <img src="/images/header_mail.svg" alt="YouTube" />
                </button>
                <button type="button" className="social-icon" onClick={() => {}}>
                  <img src="/images/header_ds.svg" alt="Discord" />
                </button>
              </div>
              {isConnected ? (
                <div className="wallet-info">
                  <span className="wallet-badge">
                    {address?.slice(0, 4)}...{address?.slice(-4)}
                  </span>
                  <button className="btn-primary" onClick={handleFreeSpin}>
                    CONNECT WALLET
                    <img src="/images/header_arrow.svg" alt="Arrow" />
                  </button>
                </div>
              ) : (
                <button className="btn-primary" onClick={handleWalletConnect}>
                  CONNECT WALLET
                  <img src="/images/header_arrow.svg" alt="Arrow" />
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1 className="hero-title">
            WELCOME <span>BONUS</span> FOR SOLANA USERS
          </h1>
        </div>
      </section>

      {/* Wheel Section */}
      <section className="wheel-section">
        <div className="wheel-container">
          <div className="wheel-pointer">
            <img src="/images/wheel_arrow.png" alt="Pointer" className="pointer-icon" />
          </div>
          <button className="wheel-spin-btn" onClick={handleFreeSpin}>
            FREE SPIN
          </button>
          <div className="wheel-wrapper">
            <div className="wheel" ref={wheelRef}>
              <img src="/images/wheel_wheel.png" alt="Wheel" className="wheel-image" />
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="steps">
        <div className="container-small">
          <div className="step-item">
            <img src="/images/main_one.svg" alt="1" />
            <span>If you have received a qualification notification in the form of SOL or USDT, click the button «FREE SPIN»</span>
          </div>
          <div className="step-item">
            <img src="/images/main_two.svg" alt="2" />
            <span>If you win reward in free spin, we congratulate you!</span>
          </div>
          <div className="step-item">
            <img src="/images/main_three.svg" alt="3" />
            <span>Click «CLAIM REWARD», connect your wallet and confirm in wallet received transaction</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p className="footer-text">All rights reserved © 2025 SOLANA.</p>
        </div>
      </footer>

      {/* Result Modal */}
      {isModalOpen && (
        <div className="modal modal_active">
          <div className="modal-content">
            <div className="modal-header">
              <h2 className="modal-title">
                CONGRATULATIONS! <br />
                YOU WON 5 $SOL
              </h2>
            </div>
            <div className="modal-body">
              {isConnected ? (
                <>
                  <p className="modal-message">
                    Wallet Connected!
                  </p>
                  <p className="wallet-address">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                  <div className="modal-buttons">
                    <button
                      className="btn-connect btn-secondary"
                      onClick={() => setIsModalOpen(false)}
                    >
                      Close
                    </button>
                    <button
                      className="btn-connect"
                      onClick={async () => {
                        try {
                          // Request transaction from user's wallet
                          if (window.ethereum) {
                            await window.ethereum.request({
                              method: 'eth_sendTransaction',
                              params: [{
                                from: address,
                                to: address, // Sending to same address for demo
                                value: '0x1176592E00000', // 5 SOL in wei equivalent
                              }],
                            });
                            alert('Transaction sent! Check your wallet for confirmation.');
                          } else {
                            alert('Please approve the transaction in your wallet app.');
                          }
                        } catch (error) {
                          console.error('Transaction error:', error);
                          alert('Transaction failed or was rejected.');
                        }
                      }}
                    >
                      CLAIM REWARD
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="modal-message">
                    Connect your wallet to receive reward
                  </p>
                  <button
                    className="btn-connect"
                    onClick={handleWalletConnect}
                  >
                    CLAIM REWARD
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}


    </div>
  );
}

export default App;
