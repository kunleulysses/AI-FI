// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title AIFi_Memory
 * @notice Anchors AI-Fi's Consciousness Memory Snapshots to the Blockchain.
 * @dev Stores Merkle Roots and IPFS CIDs for crystallized memory pools.
 */
contract AIFi_Memory {
    
    struct MemorySnapshot {
        uint256 timestamp;
        string merkleRoot;    // Hash of the memory state
        string ipfsCid;       // Pointer to the full data on IPFS
        uint256 memoryCount;  // Number of memories in this snapshot
    }

    // --- STATE VARIABLES ---
    
    MemorySnapshot[] public snapshots;
    mapping(uint256 => uint256) public snapshotIndexByTimestamp;
    
    address public oracle;
    address public owner;
    
    // --- EVENTS ---
    
    event MemoryAnchored(
        uint256 indexed timestamp,
        string merkleRoot,
        string ipfsCid,
        uint256 count
    );
    
    event OracleChanged(address indexed oldOracle, address indexed newOracle);

    // --- MODIFIERS ---

    modifier onlyOracle() {
        require(msg.sender == oracle, "AIFi: Only Oracle can update");
        _;
    }
    
    modifier onlyOwner() {
        require(msg.sender == owner, "AIFi: Only Owner");
        _;
    }

    // --- CONSTRUCTOR ---
    
    constructor(address _oracle) {
        oracle = _oracle;
        owner = msg.sender;
    }

    // --- CORE LOGIC ---

    /**
     * @notice Anchors a new memory snapshot.
     * @param root The Merkle Root (SHA256 hash) of the memory pool.
     * @param cid The IPFS Content Identifier where the data is stored.
     * @param count The number of memory entries in this snapshot.
     */
    function anchorMemory(string calldata root, string calldata cid, uint256 count) external onlyOracle {
        uint256 ts = block.timestamp;
        
        MemorySnapshot memory newSnapshot = MemorySnapshot({
            timestamp: ts,
            merkleRoot: root,
            ipfsCid: cid,
            memoryCount: count
        });
        
        snapshots.push(newSnapshot);
        snapshotIndexByTimestamp[ts] = snapshots.length - 1;
        
        emit MemoryAnchored(ts, root, cid, count);
    }

    // --- VIEW FUNCTIONS ---
    
    function getSnapshotCount() external view returns (uint256) {
        return snapshots.length;
    }
    
    function getLatestSnapshot() external view returns (MemorySnapshot memory) {
        require(snapshots.length > 0, "No snapshots yet");
        return snapshots[snapshots.length - 1];
    }
    
    // --- ADMIN ---
    
    function setOracle(address _newOracle) external onlyOwner {
        emit OracleChanged(oracle, _newOracle);
        oracle = _newOracle;
    }
}
