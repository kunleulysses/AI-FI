import React, { useEffect, useState } from 'react';
import './InventoryHUD.css';

interface Item {
    id: string;
    name: string;
    type: string;
    lore: string;
    stability: number;
    value: number;
    visuals: { color: number };
}

export const InventoryHUD: React.FC = () => {
    const [items, setItems] = useState<Item[]>([]);
    const [isOpen, setIsOpen] = useState(false);

    const fetchInventory = async () => {
        const playerId = localStorage.getItem('aion:playerId');
        if (!playerId) return;

        const res = await fetch('/api/economy/inventory', {
            headers: { 'X-Player-Id': playerId }
        });
        const data = await res.json();
        setItems(data);
    };

    const generateItem = async () => {
        const playerId = localStorage.getItem('aion:playerId');
        if (!playerId) return;

        await fetch('/api/economy/generate', {
            method: 'POST',
            headers: { 'X-Player-Id': playerId }
        });
        fetchInventory();
    };

    const appraiseItem = async (id: string) => {
        const playerId = localStorage.getItem('aion:playerId');
        if (!playerId) return;

        await fetch(`/api/economy/appraise/${id}`, {
            method: 'POST',
            headers: { 'X-Player-Id': playerId }
        });
        fetchInventory();
    };

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'i') {
                setIsOpen(prev => !prev);
                if (!isOpen) fetchInventory();
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="inventory-hud">
            <div className="inventory-header">
                <h2>🎒 Inventory</h2>
                <button onClick={generateItem}>+ Scavenge (Debug)</button>
            </div>
            <div className="inventory-grid">
                {items.map(item => (
                    <div key={item.id} className="item-card" style={{ borderColor: `#${item.visuals?.color?.toString(16)}` }}>
                        <div className="item-icon" style={{ backgroundColor: `#${item.visuals?.color?.toString(16)}` }}></div>
                        <div className="item-info">
                            <h3>{item.name}</h3>
                            <p className="item-lore">"{item.lore}"</p>
                            <div className="item-stats">
                                <span className={`stability ${item.stability < 30 ? 'critical' : ''}`}>
                                    Stability: {item.stability}%
                                </span>
                                <span className="value">
                                    Value: {item.value > 0 ? `${item.value} 💎` : 'Unappraised'}
                                </span>
                            </div>
                            {item.value === 0 && (
                                <button onClick={() => appraiseItem(item.id)}>Appraise</button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
