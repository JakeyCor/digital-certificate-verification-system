// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateRegistry {
    struct Certificate {
        uint256 id;
        string studentName;
        string courseName;
        string certificateHash;
        address issuer;
        bool exists;
    }

    uint256 public certificateCount;
    mapping(uint256 => Certificate) public certificates;

    function issueCertificate(string memory _studentName, string memory _courseName, string memory _certificateHash) public {
        certificateCount++;
        certificates[certificateCount] = Certificate(certificateCount, _studentName, _courseName, _certificateHash, msg.sender, true);
    }

    function verifyCertificate(uint256 _id, string memory _certificateHash) public view returns (bool) {
        if (!certificates[_id].exists) return false;
        return keccak256(bytes(certificates[_id].certificateHash)) == keccak256(bytes(_certificateHash));
    }
}