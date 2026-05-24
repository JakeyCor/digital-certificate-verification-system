const { expect } = require("chai");

describe("Digital Certificate Verification System", function () {
  it("Should issue and verify a certificate", async function () {
    const CertificateRegistry = await ethers.getContractFactory("CertificateRegistry");
    const registry = await CertificateRegistry.deploy();

    await registry.issueCertificate("Jake Corkill", "Bachelor of IT", "hash123");

    expect(await registry.verifyCertificate(1, "hash123")).to.equal(true);
    expect(await registry.verifyCertificate(1, "wronghash")).to.equal(false);
  });

  it("Should grant and revoke access", async function () {
    const [owner, employer] = await ethers.getSigners();

    const CertificateAccess = await ethers.getContractFactory("CertificateAccess");
    const access = await CertificateAccess.deploy();

    await access.grantAccess(1, employer.address);
    expect(await access.hasAccess(1, employer.address)).to.equal(true);

    await access.revokeAccess(1, employer.address);
    expect(await access.hasAccess(1, employer.address)).to.equal(false);
  });

  it("Should revoke a certificate", async function () {
    const CertificateRevocation = await ethers.getContractFactory("CertificateRevocation");
    const revocation = await CertificateRevocation.deploy();

    await revocation.revokeCertificate(1);

    expect(await revocation.isRevoked(1)).to.equal(true);
  });
});