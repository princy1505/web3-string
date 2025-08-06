import React, { useEffect, useState } from "react";
import TokenABI from "../abi/TokenABI.json";

const CONTRACT_ADDRESS = "0x8692AFA2AFd664d1735dCF43FEA0757c8c059Afc";

const TokenInfo = ({ web3, account }) => {
  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [supply, setSupply] = useState("");
  const [balance, setBalance] = useState("");

  useEffect(() => {
    const loadData = async () => {
      if (!web3 || !account) return;

      const contract = new web3.eth.Contract(TokenABI, CONTRACT_ADDRESS);

      const _name = await contract.methods.name().call();
      const _symbol = await contract.methods.symbol().call();
      const _supply = await contract.methods.totalSupply().call();
      const _balance = await contract.methods.balanceOf(account).call();

      const decimals = await contract.methods.decimals().call();

      setName(_name);
      setSymbol(_symbol);
   setSupply(Number(_supply) / Math.pow(10, Number(decimals)));
setBalance(Number(_balance) / Math.pow(10, Number(decimals)));

    };

    loadData();
  }, [web3, account]);

  return (
    <div>
      <h2>Token Info</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Symbol:</strong> {symbol}</p>
      <p><strong>Total Supply:</strong> {supply}</p>
      <p><strong>Your Balance:</strong> {balance}</p>
    </div>
  );
};

export default TokenInfo;
