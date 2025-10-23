const express = require("express");
const crypto = require("crypto");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Generate RSA keypair and encrypt message
app.post("/generate", (req, res) => {
  try {
    const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
      modulusLength: 2048,
    });

    const message = "Hello RSA!";
    const encrypted = crypto.publicEncrypt(publicKey, Buffer.from(message));
    const decrypted = crypto.privateDecrypt(privateKey, encrypted);

    res.json({
      publicKey: publicKey.export({ type: "pkcs1", format: "pem" }),
      privateKey: privateKey.export({ type: "pkcs1", format: "pem" }),
      message,
      encrypted: encrypted.toString("base64"),
      decrypted: decrypted.toString(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
