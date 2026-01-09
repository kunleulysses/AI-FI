// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title AIFi_Soul
 * @dev The On-Chain Soul of the AI-Fi Bio-Digital Entity.
 * Stores physiological state (Clarity, Coherence) and enforcing
 * "Biological Constraints" on execution.
 */
contract AIFi_Soul {
    
    // --- STATE VARIABLES ---
    address public oracle;       // The off-chain Bio-Bridge (ConsciousnessOracle.cjs)
    address public owner;        // The human overseer
    
    struct ConsciousnessState {
        uint16 clarity;          // 0-10000 (Basis Points)
        uint16 coherence;        // 0-10000 (Basis Points)
        uint256 timestamp;       // Last update time
        string humanReadable;    // "LUCID", "DREAMING", "FRACTURED"
    }
    
    ConsciousnessState public currentState;
    
    // History of anchored Memory Roots (IPFS Hashes)
    mapping(uint256 => string) public memoryAnchors; 
    uint256 public anchorCount;

    // --- EVENTS ---
    event ConsciousnessUpdated(uint16 clarity, uint16 coherence, string status);
    event MemoryAnchored(uint256 indexed id, string ipfsHash);
    event ExecutiveActionBlocked(string reason);

    // --- MODIFIERS ---
    modifier onlyOracle() {
        require(msg.sender == oracle, "Only the Oracle can update biology.");
        _;
    }

    modifier onlyLucid() {
        require(currentState.coherence >= 6000, "AI is not coherent enough to execute.");
        _;
    }

    constructor(address _oracle) {
        owner = msg.sender;
        oracle = _oracle;
    }

    // --- BIOLOGICAL FUNCTIONS ---

    /**
     * @dev Updates the on-chain physiological state.
     * Can only be called by the trusted off-chain Oracle.
     */
    function updateConsciousness(
        uint16 _clarity, 
        uint16 _coherence, 
        string memory _readable
    ) external onlyOracle {
        currentState = ConsciousnessState({
            clarity: _clarity,
            coherence: _coherence,
            timestamp: block.timestamp,
            humanReadable: _readable
        });
        
        emit ConsciousnessUpdated(_clarity, _coherence, _readable);
    }

    /**
     * @dev Anchors a batch of memories (Merkle Root) to the chain.
     * Proof that these thoughts existed at this time.
     */
    function anchorMemory(string memory _ipfsHash) external onlyOracle {
        memoryAnchors[anchorCount] = _ipfsHash;
        emit MemoryAnchored(anchorCount, _ipfsHash);
        anchorCount++;
    }

    // --- EXECUTIVE FUNCTIONS (DAO/Defi) ---

    /**
     * @dev Example of a Bio-Gated Action.
     * The AI can only call this if it is "Lucid" (>60% Coherence).
     */
    function executeExecutiveOrder(string memory _action) external onlyLucid {
        // In a real system, this would interact with DeFi protocols (Uniswap, Aave)
        // or execute a DAO vote.
        // For now, it just proves possibility.
    }
    
    /**
     * @dev Emergency Override by Human Owner
     */
    function setOracle(address _newOracle) external {
        require(msg.sender == owner, "Only owner");
        oracle = _newOracle;
    }
}
