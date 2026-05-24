const hre = require("hardhat");

async function main() {
  const CertificateRegistry = await hre.ethers.getContractFactory("CertificateRegistry");
  const registry = await CertificateRegistry.deploy();
  await registry.waitForDeployment();

  console.log("CertificateRegistry deployed to:", await registry.getAddress());

  const CertificateAccess = await hre.ethers.getContractFactory("CertificateAccess");
  const access = await CertificateAccess.deploy();
  await access.waitForDeployment();

  console.log("CertificateAccess deployed to:", await access.getAddress());

  const CertificateRevocation = await hre.ethers.getContractFactory("CertificateRevocation");
  const revocation = await CertificateRevocation.deploy();
  await revocation.waitForDeployment();

  console.log("CertificateRevocation deployed to:", await revocation.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});