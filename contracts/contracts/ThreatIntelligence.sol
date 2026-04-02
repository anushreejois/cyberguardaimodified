// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ThreatIntelligence {
    
    // Simple structure to store threat data
    struct Threat {
        string cveId;
        string description;
        uint8 severity;        // 1-10 scale
        address reporter;      // Who reported it
        uint256 timestamp;     // When it was reported
    }
    
    // Storage
    mapping(uint256 => Threat) public threats;
    uint256 public threatCount;
    
    // Event for logging
    event ThreatAdded(uint256 threatId, string cveId, address reporter);
    
    // Function to add a threat
    function addThreat(
        string memory _cveId,
        string memory _description,
        uint8 _severity
    ) public {
        require(_severity >= 1 && _severity <= 10, "Severity must be 1-10");
        
        threatCount++;
        threats[threatCount] = Threat({
            cveId: _cveId,
            description: _description,
            severity: _severity,
            reporter: msg.sender,
            timestamp: block.timestamp
        });
        
        emit ThreatAdded(threatCount, _cveId, msg.sender);
    }
    
    // Function to get a threat
    function getThreat(uint256 _threatId) public view returns (
        string memory cveId,
        string memory description,
        uint8 severity,
        address reporter,
        uint256 timestamp
    ) {
        Threat memory threat = threats[_threatId];
        return (
            threat.cveId,
            threat.description,
            threat.severity,
            threat.reporter,
            threat.timestamp
        );
    }
}
