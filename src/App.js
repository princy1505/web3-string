import React, { useState } from "react";
import ConnectWallet from "./components/ConnectWallet";
import TokenInfo from "./components/TokenInfo";

function App() {
  const [web3, setWeb3] = useState(null);
  const [account, setAccount] = useState(null);

  return (
    <div className="App">
      <h1>🚀 My Custom Token DApp</h1>
      <ConnectWallet setWeb3={setWeb3} setAccount={setAccount} />
      {web3 && account && <TokenInfo web3={web3} account={account} />}
    </div>
  );
}

export default App;
