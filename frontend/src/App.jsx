import { useState } from "react";
import { ethers } from "ethers";
import "./App.css";

const registryAddress = "0x5e48c2b2d9B3E06a8F5F65958938a6E7dc8f7121";
const accessAddress = "0xFE5Eb3a0854B76644afF62C41a67E30886B54884";
const revocationAddress = "0xb141b430d56D198E2d2f7519C0f5b6748d888296";

const registryAbi = [
  "function issueCertificate(string memory _studentName, string memory _courseName, string memory _certificateHash) public",
  "function verifyCertificate(uint256 _id, string memory _certificateHash) public view returns (bool)",
  "function certificateCount() public view returns (uint256)"
];

const accessAbi = [
  "function grantAccess(uint256 _certificateId, address _viewer) public",
  "function revokeAccess(uint256 _certificateId, address _viewer) public",
  "function hasAccess(uint256 _certificateId, address _viewer) public view returns (bool)"
];

const revocationAbi = [
  "function revokeCertificate(uint256 _certificateId) public",
  "function isRevoked(uint256 _certificateId) public view returns (bool)"
];

function App() {
  const [account, setAccount] = useState("");
  const [studentName, setStudentName] = useState("");
  const [courseName, setCourseName] = useState("");
  const [certificateHash, setCertificateHash] = useState("");
  const [verifyId, setVerifyId] = useState("");
  const [verifyHash, setVerifyHash] = useState("");
  const [viewerAddress, setViewerAddress] = useState("");
  const [accessId, setAccessId] = useState("");
  const [revokeId, setRevokeId] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info"); // "success" | "error" | "info"

  async function getSigner() {
    if (!window.ethereum) {
      alert("MetaMask is required");
      return null;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    return await provider.getSigner();
  }

  async function connectWallet() {
    const signer = await getSigner();
    if (!signer) return;

    const address = await signer.getAddress();
    setAccount(address);
    setMessage("Wallet connected"); setMessageType("info");
  }

  async function issueCertificate() {
    try {
      const signer = await getSigner();
      const registry = new ethers.Contract(registryAddress, registryAbi, signer);

      setMessage("Issuing certificate... confirm in MetaMask"); setMessageType("info");

      const tx = await registry.issueCertificate(studentName, courseName, certificateHash);
      await tx.wait();

      const count = await registry.certificateCount();

      setMessage(`Certificate issued successfully. Certificate ID: ${count.toString()}`); setMessageType("success");
    } catch (error) {
      console.error(error);
      setMessage("Error issuing certificate"); setMessageType("error");
    }
  }

  async function verifyCertificate() {
    try {
      const signer = await getSigner();
      const registry = new ethers.Contract(registryAddress, registryAbi, signer);

      const result = await registry.verifyCertificate(verifyId, verifyHash);

      setMessage(result ? "Certificate is VALID" : "Certificate is INVALID"); setMessageType(result ? "success" : "error");
    } catch (error) {
      console.error(error);
      setMessage("Error verifying certificate"); setMessageType("error");
    }
  }

  async function grantAccess() {
    try {
      const signer = await getSigner();
      const access = new ethers.Contract(accessAddress, accessAbi, signer);

      setMessage("Granting access... confirm in MetaMask"); setMessageType("info");

      const tx = await access.grantAccess(accessId, viewerAddress);
      await tx.wait();

      setMessage("Access granted successfully"); setMessageType("success");
    } catch (error) {
      console.error(error);
      setMessage("Error granting access"); setMessageType("error");
    }
  }

  async function revokeAccess() {
    try {
      const signer = await getSigner();
      const access = new ethers.Contract(accessAddress, accessAbi, signer);

      setMessage("Revoking access... confirm in MetaMask"); setMessageType("info");

      const tx = await access.revokeAccess(accessId, viewerAddress);
      await tx.wait();

      setMessage("Access revoked successfully"); setMessageType("success");
    } catch (error) {
      console.error(error);
      setMessage("Error revoking access"); setMessageType("error");
    }
  }

  async function revokeCertificate() {
    try {
      const signer = await getSigner();
      const revocation = new ethers.Contract(revocationAddress, revocationAbi, signer);

      setMessage("Revoking certificate... confirm in MetaMask"); setMessageType("info");

      const tx = await revocation.revokeCertificate(revokeId);
      await tx.wait();

      setMessage("Certificate revoked successfully"); setMessageType("success");
    } catch (error) {
      console.error(error);
      setMessage("Error revoking certificate"); setMessageType("error");
    }
  }

  async function checkRevoked() {
    try {
      const signer = await getSigner();
      const revocation = new ethers.Contract(revocationAddress, revocationAbi, signer);

      const result = await revocation.isRevoked(revokeId);

      setMessage(result ? "Certificate is REVOKED" : "Certificate is NOT revoked"); setMessageType(result ? "error" : "success");
    } catch (error) {
      console.error(error);
      setMessage("Error checking revocation"); setMessageType("error");
    }
  }

  return (
    <div className="container">
      <h1>Digital Certificate Verification System</h1>
      <p>Blockchain DApp using Solidity, Sepolia, MetaMask and Ethers.js</p>

      <button onClick={connectWallet}>Connect MetaMask</button>

      {account && <p><strong>Connected:</strong> {account}</p>}

      <div className="card">
        <h2>Issue Certificate</h2>
        <input placeholder="Student name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
        <input placeholder="Course name" value={courseName} onChange={(e) => setCourseName(e.target.value)} />
        <input placeholder="Certificate hash e.g. hash123" value={certificateHash} onChange={(e) => setCertificateHash(e.target.value)} />
        <button onClick={issueCertificate}>Issue Certificate</button>
      </div>

      <div className="card">
        <h2>Verify Certificate</h2>
        <input placeholder="Certificate ID" value={verifyId} onChange={(e) => setVerifyId(e.target.value)} />
        <input placeholder="Certificate hash" value={verifyHash} onChange={(e) => setVerifyHash(e.target.value)} />
        <button onClick={verifyCertificate}>Verify Certificate</button>
      </div>

      <div className="card">
        <h2>Access Control</h2>
        <input placeholder="Certificate ID" value={accessId} onChange={(e) => setAccessId(e.target.value)} />
        <input placeholder="Viewer wallet address" value={viewerAddress} onChange={(e) => setViewerAddress(e.target.value)} />
        <button onClick={grantAccess}>Grant Access</button>
        <button onClick={revokeAccess}>Revoke Access</button>
      </div>

      <div className="card">
        <h2>Certificate Revocation</h2>
        <input placeholder="Certificate ID" value={revokeId} onChange={(e) => setRevokeId(e.target.value)} />
        <button onClick={revokeCertificate}>Revoke Certificate</button>
        <button onClick={checkRevoked}>Check Revoked Status</button>
      </div>

      {message && (
        <div className={`message-overlay message-overlay--${messageType}`}>
          <span>{message}</span>
          <button className="message-overlay__close" onClick={() => setMessage("")}>✕</button>
        </div>
      )}
    </div>
  );
}

export default App;