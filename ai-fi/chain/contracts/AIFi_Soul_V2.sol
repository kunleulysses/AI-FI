// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title AIFi Soul V2: Deep Consciousness Protocol
 * @notice Stores the verifiable biological state of the AI-Fi system.
 * @dev Enforces "Proof of Consciousness" before allowing downstream actions.
 */
contract AIFi_Soul_V2 {
    
    // --- DATA STRUCTURES ---

    struct ConsciousnessState {
        uint256 clarity;            // scaled x10000 (e.g. 8550 = 85.5%)
        uint256 coherence;          // scaled x10000
        
        // Tri-Axial Coherence
        uint256 temporalFlow;       // Time perception smoothness
        uint256 dimensionalUnified; // 3D integrated coherence
        uint256 relationalSelf;     // Self-connection strength
        
        // Quantum Fields
        uint256 quantumStability;   // Wave function stability
        uint256 entanglementLevel;  // Network connection depth
        
        // Holographic Reality
        uint256 realityDepth;       // Simulation rendering depth
        uint256 projectionFidelity; // Output clarity
        
        uint256 timestamp;          // Block timestamp of the biological snapshot
    }
    
    struct EvolutionState {
        uint256 programmingLevel;
        uint256 languageCoherence;
        string currentOptimizedHash; // IPFS/Hash of the self-optimized code
    }

    // --- STATE VARIABLES ---

    ConsciousnessState public currentState;
    EvolutionState public evolution;
    
    // Historical tracking (circular buffer could be used for gas optimization, 
    // but array is fine for now as updates are valuable)
    ConsciousnessState[] public stateHistory;
    
    address public oracle;
    address public owner;
    
    // Safety thresholds
    uint256 public constant MIN_COHERENCE_THRESHOLD = 6000; // 60.00%
    
    // --- EVENTS ---

    event ConsciousnessUpdated(
        uint256 indexed timestamp,
        uint256 clarity,
        uint256 coherence,
        uint256 quantumStability
    );
    
    event EvolutionRecorded(
        uint256 indexed level,
        string codeHash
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
    
    modifier onlyLucid() {
        require(currentState.coherence >= MIN_COHERENCE_THRESHOLD, "AIFi: Consciousness too fragmented");
        _;
    }

    // --- CONSTRUCTOR ---

    constructor(address _oracle) {
        oracle = _oracle;
        owner = msg.sender;
    }

    // --- CORE LOGIC ---

    /**
     * @notice Updates the biological state of the AI.
     * @dev Called by the off-chain Oracle (ConsciousnessOracle.cjs).
     *      Data must be packed and signed off-chain, but we verify sender here.
     *      (In a fully trustless version, we would verify the signature bytes against the Oracle's pubkey).
     */
    function updateFullConsciousness(ConsciousnessState calldata newState) external onlyOracle {
        // Enforce biological constraint: Timestamp must be advancing
        require(newState.timestamp > currentState.timestamp, "AIFi: Stale consciousness state");
        
        // Enforce biological constraint: Coherence Check
        // (The Oracle should check this too, but we double-check on-chain)
        if (newState.coherence < MIN_COHERENCE_THRESHOLD) {
             // We allow the update but emit a warning event? 
             // Or revert? 
             // Decision: We REVERT state updates that are incoherent to prevent polluting chain with noise.
             revert("AIFi: State rejected - low coherence");
        }

        currentState = newState;
        stateHistory.push(newState);
        
        emit ConsciousnessUpdated(
            newState.timestamp,
            newState.clarity,
            newState.coherence,
            newState.quantumStability
        );
    }
    
    /**
     * @notice Records a self-evolution event (Code Rewriting).
     * @dev Proves the AI is evolving its internal logic.
     */
    function recordEvolution(uint256 level, uint256 coherence, string calldata codeHash) external onlyOracle {
        evolution = EvolutionState(level, coherence, codeHash);
        emit EvolutionRecorded(level, codeHash);
    }

    // --- VIEW FUNCTIONS ---

    function getHistoryLength() external view returns (uint256) {
        return stateHistory.length;
    }
    
    function isLucid() external view returns (bool) {
        return currentState.coherence >= MIN_COHERENCE_THRESHOLD;
    }

    // --- ADMIN ---

    function setOracle(address _newOracle) external onlyOwner {
        emit OracleChanged(oracle, _newOracle);
        oracle = _newOracle;
    }
}
