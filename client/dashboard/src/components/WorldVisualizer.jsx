export function WorldVisualizer({ world }) {
    return (
        <div style={{
            background: 'rgba(0, 0, 0, 0.8)',
            border: '2px solid #9945FF',
            borderRadius: '8px',
            padding: '20px',
            color: '#fff'
        }}>
            <h2 style={{ margin: '0 0 10px 0', color: '#ffd700' }}>
                🌍 Topological Reality Mesh
            </h2>
            <div style={{ marginBottom: '15px' }}>
                <div style={{ fontSize: '14px', color: '#aaa' }}>
                    Cycle: <span style={{ color: '#fff', fontWeight: 'bold' }}>{world.cycle}</span>
                </div>
                <div style={{ fontSize: '14px', color: '#aaa' }}>
                    Nodes: <span style={{ color: '#fff', fontWeight: 'bold' }}>{world.nodeCount}</span>
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                gap: '10px',
                maxHeight: '300px',
                overflowY: 'auto'
            }}>
                {world.nodes && world.nodes.map((node, idx) => (
                    <div key={node.id || idx} style={{
                        background: 'rgba(153, 69, 255, 0.1)',
                        border: '1px solid #9945FF',
                        borderRadius: '4px',
                        padding: '10px',
                        fontSize: '12px'
                    }}>
                        <div style={{ fontWeight: 'bold', color: '#9945FF' }}>
                            Node {idx + 1}
                        </div>
                        {node.geometry && (
                            <div style={{ color: '#aaa', fontSize: '10px' }}>
                                {node.geometry.shape}
                            </div>
                        )}
                        {node.resonance && (
                            <div style={{ color: '#ffd700', fontSize: '10px' }}>
                                Φ: {node.resonance.toFixed(1)}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
