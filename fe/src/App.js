import React, { useState } from "react";
import "./App.css";

function App() {
  const [p, setP] = useState("");
  const [q, setQ] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);

  const handleGenerate = async () => {
    try {
      const res = await fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          p: parseInt(p),
          q: parseInt(q),
          message,
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <h1>🔐 RSA Visualizer</h1>
      <div className="input-box">
        <input
          type="number"
          placeholder="Enter prime p"
          value={p}
          onChange={(e) => setP(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter prime q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter message (1 character)"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={handleGenerate}>Generate & Encrypt</button>
      </div>

      {result && (
        <div className="output">
          <h2>🔢 RSA Key Generation Steps</h2>
          <p>
            n = p × q = <b>{result.n}</b>
          </p>
          <p>
            φ(n) = (p−1)(q−1) = <b>{result.phi}</b>
          </p>
          <p>
            e (Public key) = <b>{result.e}</b>
          </p>
          <p>
            d (Private key) = <b>{result.d}</b>
          </p>
          <h2>🧮 Encryption</h2>
          <p>
            Encrypted Message: <b>{result.encrypted}</b>
          </p>
          <h2>🔓 Decryption</h2>
          <p>
            Decrypted Message: <b>{result.decrypted}</b>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
