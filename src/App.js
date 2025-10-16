import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import axios from "axios";

function App() {
  const [walletAddress, setWalletAddress] = useState(null);
  const [prices, setPrices] = useState({ btc: 0, eth: 0 });
  const [fakeTrades, setFakeTrades] = useState([]);

  // Connect MetaMask wallet
  async function connectWallet() {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        setWalletAddress(accounts[0]);
      } catch (err) {
        alert("Wallet connection rejected");
      }
    } else {
      alert("MetaMask not detected");
    }
  }

  // Fetch live crypto prices
  async function getPrices() {
    const res = await axios.get(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd"
    );
    setPrices({
      btc: res.data.bitcoin.usd,
      eth: res.data.ethereum.usd,
    });
  }

  // Simulate fake trades
  function simulateTrade() {
    const assets = ["BTC", "ETH"];
    const actions = ["BUY", "SELL"];
    const asset = assets[Math.floor(Math.random() * assets.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const amount = (Math.random() * 2).toFixed(3);
    const price = asset === "BTC" ? prices.btc : prices.eth;

    const newTrade = {
      id: Date.now(),
      text: `${action} ${amount} ${asset} @ $${price}`,
    };

    setFakeTrades((prev) => [newTrade, ...prev.slice(0, 9)]);
  }

  useEffect(() => {
    getPrices();
    const priceInterval = setInterval(getPrices, 10000);
    const tradeInterval = setInterval(simulateTrade, 5000);
    return () => {
      clearInterval(priceInterval);
      clearInterval(tradeInterval);
    };
  }, [prices.btc, prices.eth]);

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Web3 Trading Dashboard</h1>

      <button onClick={connectWallet} style={styles.button}>
        {walletAddress ? `Connected: ${walletAddress.slice(0, 6)}...` : "Connect Wallet"}
      </button>

      <div style={styles.priceContainer}>
        <h3>BTC: ${prices.btc}</h3>
        <h3>ETH: ${prices.eth}</h3>
      </div>

      <h2 style={{ marginTop: 20 }}>🤖 Recent Bot Trades</h2>
      <div style={styles.tradeBox}>
        {fakeTrades.map((t) => (
          <div key={t.id} style={styles.trade}>{t.text}</div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Poppins, sans-serif",
    background: "linear-gradient(to right, #0f0c29, #302b63, #24243e)",
    minHeight: "100vh",
    color: "white",
    padding: 30,
  },
  header: { fontSize: 32, fontWeight: "bold" },
  button: {
    marginTop: 20,
    padding: "10px 25px",
    borderRadius: 10,
    backgroundColor: "#4CAF50",
    border: "none",
    color: "white",
    cursor: "pointer",
  },
  priceContainer: {
    display: "flex",
    justifyContent: "center",
    gap: 20,
    marginTop: 30,
    fontSize: 22,
  },
  tradeBox: {
    backgroundColor: "rgba(255,255,255,0.1)",
    margin: "20px auto",
    width: "80%",
    maxWidth: 500,
    padding: 15,
    borderRadius: 10,
    textAlign: "left",
  },
  trade: {
    padding: "8px 0",
    borderBottom: "1px solid rgba(255,255,255,0.2)",
  },
};

export default App;

