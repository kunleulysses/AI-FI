export function SigilInspector({ entities }) {
    if (!entities || entities.length === 0) {
        return (
            <div style={{
                background: 'rgba(0, 0, 0, 0.8)',
                border: '2px solid #444',
                borderRadius: '8px',
                padding: '20px',
                color: '#aaa'
            }}>
                <h2 style={{ margin: '0 0 10px 0', color: '#ffd700' }}>
                    ✡️ Sigil Soul Inspector
                </h2>
                <p>No entities manifested yet...</p>
            </div>
        );
    }

    return (
        <div style={{
            background: 'rgba(0, 0, 0, 0.8)',
            border: '2px solid #00ffaa',
            borderRadius: '8px',
            padding: '20px',
            color: '#fff'
        }}>
            <h2 style={{ margin: '0 0 10px 0', color: '#ffd700' }}>
                ✡️ Sigil Soul Inspector
            </h2>
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {entities.map(entity => (
                    <div key={entity.id} style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        padding: '15px',
                        marginBottom: '10px',
                        borderRadius: '4px',
                        borderLeft: '4px solid ' + (entity.dna?.archetype === 'TRIANGLE' ? '#ff4444' : '#44ff44')
                    }}>
                        <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                            {entity.type} #{entity.id.slice(-6)}
                        </div>
                        <div style={{ fontSize: '12px', color: '#aaa' }}>
                            Archetype: <span style={{ color: '#00ffaa' }}>{entity.dna?.archetype || 'Unknown'}</span>
                        </div>
                        {entity.dna?.geometry && (
                            <div style={{ fontSize: '12px', color: '#aaa' }}>
                                Geometry: {entity.dna.geometry.type} ({entity.dna.geometry.points} points)
                            </div>
                        )}
                        <div style={{ fontSize: '12px', color: '#aaa' }}>
                            Resonance: <span style={{ color: '#ffd700' }}>{(entity.dna?.resonanceField || 0).toFixed(2)}</span>
                        </div>
                        {entity.stats && (
                            <div style={{ fontSize: '12px', marginTop: '5px' }}>
                                Strength: {entity.stats.strength?.toFixed(1)} |
                                Intelligence: {entity.stats.intelligence?.toFixed(1)} |
                                Magic: {entity.stats.magic?.toFixed(1)}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
