import { useState, useEffect } from 'react';
import api from '../utils/api';

export const useAIFiOptimization = () => {
    const [theme, setTheme] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchConfig = async () => {
        try {
            // Using the new endpoint we added to router.cjs
            // Note: api.js base is /api/ai-fi, so we need to match the router path
            // Router mounted at /api/ai-fi, endpoint is /experience/ui-optimization
            const config = await api.request('/experience/ui-optimization');
            if (config && config.theme) {
                setTheme(config.theme);
            }
        } catch (error) {
            console.error('Failed to fetch AI-Fi UI config:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchConfig();

        // Optional: Poll for updates or listen to websocket if available
        const interval = setInterval(fetchConfig, 30000); // Check every 30s
        return () => clearInterval(interval);
    }, []);

    return { theme, loading, refetch: fetchConfig };
};
