/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                background: 'var(--bg)',
                surface: 'var(--surface)',
                'surface-2': 'var(--surface-2)',
                border: 'var(--border)',
                // Titan v5.0 Palette
                titan: {
                    substrate: 'hsl(var(--substrate))',
                    grid: 'hsl(var(--substrate-grid))',
                    surface: 'hsl(var(--surface-primary))',
                    surface2: 'hsl(var(--surface-secondary))',
                    hairline: 'hsl(var(--border-hairline))',
                    text: 'hsl(var(--text-primary))',
                    label: 'hsl(var(--text-secondary))',
                },
                // Signals
                signal: {
                    up: 'hsl(var(--signal-up))',
                    down: 'hsl(var(--signal-down))',
                    active: 'hsl(var(--signal-active))',
                    alert: 'hsl(var(--signal-alert))',
                },
                fontFamily: {
                    sans: ['Inter', 'sans-serif'],
                    mono: ['JetBrains Mono', 'monospace'],
                },
                backgroundImage: {
                    'accent-gradient': 'var(--accent-gradient)',
                },
                // Landing Page Colors (Legacy Preview)
                landing: {
                    accent: '#0d9488',
                    'accent-light': '#2dd4bf',
                    bg: '#ffffff',
                    surface: '#f8fafc',
                    border: 'rgba(0, 0, 0, 0.06)',
                    'text-main': '#020617',
                    'text-sub': '#64748b',
                }
            },
        },
    },
    plugins: [],
}
