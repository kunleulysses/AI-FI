import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
    :root {
        --font-display: 'Playfair Display', serif;
        --font-sans: ${props => props.theme.fontFamily || "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"};
        --color-primary: ${props => props.theme.primary || '#10b981'};
        --color-secondary: ${props => props.theme.secondary || '#000000'};
        --color-accent: ${props => props.theme.accent || '#fbbf24'};
        --color-background: ${props => props.theme.background || '#000000'};
        --color-text: ${props => props.theme.text || '#ffffff'};
        --color-card: ${props => props.theme.card || 'rgba(255,255,255,0.04)'};
        --color-muted: ${props => props.theme.muted || '#94a3b8'};
        --color-border: ${props => props.theme.border || 'rgba(255,255,255,0.08)'};
    }
    body {
        font-family: var(--font-sans);
        letter-spacing: 0.01em;
        background-color: var(--color-background);
        color: var(--color-text);
        transition: background-color 0.3s ease, color 0.3s ease;
    }
    h1, h2, h3, .font-serif {
        font-family: var(--font-display);
        letter-spacing: 0.01em;
    }
    
    /* Dynamic overrides for Tailwind classes if needed */
    .text-emerald-400 { color: var(--color-primary) !important; }
    .bg-emerald-400 { background-color: var(--color-primary) !important; }
    .border-emerald-500\/30 { border-color: var(--color-primary) !important; opacity: 0.3; }
    .text-emerald-100 { color: var(--color-text) !important; opacity: 0.9; }
`;

export default GlobalStyles;
