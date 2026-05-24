// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateRevocation {

    mapping(uint256 => bool) public revokedCertificates;

    function revokeCertificate(
        uint256 _certificateId
    ) public {

        revokedCertificates[_certificateId] = true;
    }

    function isRevoked(
        uint256 _certificateId
    ) public view returns (bool) {

        return revokedCertificates[_certificateId];
    }
}