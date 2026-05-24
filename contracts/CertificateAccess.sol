// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CertificateAccess {
    mapping(uint256 => mapping(address => bool)) public accessPermissions;

    function grantAccess(uint256 _certificateId, address _viewer) public {
        accessPermissions[_certificateId][_viewer] = true;
    }

    function revokeAccess(uint256 _certificateId, address _viewer) public {
        accessPermissions[_certificateId][_viewer] = false;
    }

    function hasAccess(uint256 _certificateId, address _viewer) public view returns (bool) {
        return accessPermissions[_certificateId][_viewer];
    }
}