const hre = require("hardhat");

async function main() {
  const registryAddress = "0x5e48c2b2d9B3E06a8F5F65958938a6E7dc8f7121";
  const accessAddress = "0xFE5Eb3a0854B76644afF62C41a67E30886B54884";
  const revocationAddress = "0xb141b430d56D198E2d2f7519C0f5b6748d888296";

  const registry = await hre.ethers.getContractAt("CertificateRegistry", registryAddress);
  const access = await hre.ethers.getContractAt("CertificateAccess", accessAddress);
  const revocation = await hre.ethers.getContractAt("CertificateRevocation", revocationAddress);

  console.log("Issuing certificate...");
  const issueTx = await registry.issueCertificate(
    "Jake Corkill",
    "Bachelor of IT",
    "hash123"
  );
  await issueTx.wait();
  console.log("Certificate issued!");

  const valid = await registry.verifyCertificate(1, "hash123");
  console.log("Certificate valid:", valid);

  console.log("Granting access...");
  const grantTx = await access.grantAccess(
    1,
    "0xD13ee12ca5Edb32b6955e93f1BcCaDfe8b3dFc61"
  );
  await grantTx.wait();
  console.log("Access granted!");

  const hasAccess = await access.hasAccess(
    1,
    "0xD13ee12ca5Edb32b6955e93f1BcCaDfe8b3dFc61"
  );
  console.log("Has access:", hasAccess);

  console.log("Revoking certificate...");
  const revokeTx = await revocation.revokeCertificate(1);
  await revokeTx.wait();
  console.log("Certificate revoked!");

  const revoked = await revocation.isRevoked(1);
  console.log("Is revoked:", revoked);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});