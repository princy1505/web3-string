import React, { useState } from "react";
import Web3 from "web3";

const ConnectWallet = ({ setWeb3, setAccount }) => {
  const [connected, setConnected] = useState(false);

  const connectWallet = async () => {
    if (window.ethereum) {
      const web3Instance = new Web3(window.ethereum);
      await window.ethereum.request({ method: "eth_requestAccounts" });
      const accounts = await web3Instance.eth.getAccounts();
      setWeb3(web3Instance);
      setAccount(accounts[0]);
      setConnected(true);
    } else {
      alert("Please install MetaMask!");
    }
  };

  return (
    <div>
      <button onClick={connectWallet}>
        {connected ? "Wallet Connected ✅" : "Connect Wallet"}
      </button>
    </div>
  );
};

export default ConnectWallet;
