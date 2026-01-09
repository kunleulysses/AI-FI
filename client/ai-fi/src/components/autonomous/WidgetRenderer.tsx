import React from 'react';
import HolographicTilt from './HolographicTilt';

export interface WidgetProps {
    [key: string]: any;
}

export interface WidgetConfig {
    id: string;
    type: string;
    props: WidgetProps;
    colSpan?: number;
}

// === ATOMIC IMMACULATE WIDGETS ===

const HeaderWidget = ({ title, subtitle }: WidgetProps) => (
    <div className="mb-8 pl-1">
        <h1 className="text-3xl font-bold text-[var(--text-primary)] tracking-tight">{title}</h1>
        <p className="text-[var(--text-secondary)] mt-1 font-light tracking-wide text-lg opacity-80">{subtitle}</p>
    </div>
);

const MetricCardWidget = ({ label, value, trend, status }: WidgetProps) => {
    // Status mapping to new variables
    const getStatusColor = (s: string) => {
        switch (s) {
            case 'excellent': return 'text-[var(--signal-green)]';
            case 'good': return 'text-[var(--signal-cyan)]';
            case 'warning': return 'text-[var(--signal-amber)]';
            case 'critical': return 'text-rose-500';
            default: return 'text-[var(--text-mono)]';
        }
    };

    return (
        <div className="p-8 rounded-[2rem] surface-immaculate glass-prism-edge group hover:bg-white/80 transition-all duration-700 ease-[var(--ease-fluid)] h-full relative overflow-hidden flex flex-col justify-between">
            {/* Inner Highlight for Depth */}
            <div className="absolute inset-px rounded-[2rem] border border-white/50 pointer-events-none" />

            <div className="flex justify-between items-start mb-4">
                <div className="text-[10px] font-bold text-[var(--text-mono)] tracking-[0.2em] uppercase opacity-50">{label}</div>
                {/* Tiny Status Indicator */}
                <div className={`w-1.5 h-1.5 rounded-full ${status === 'excellent' ? 'bg-[var(--signal-green)]' : 'bg-slate-300'} shadow-[0_0_8px_rgba(0,0,0,0.1)]`} />
            </div>

            <div className="relative">
                <div className="text-5xl font-bold text-[var(--text-primary)] tracking-tight mix-blend-color-dodge text-shadow-sm">{value}</div>
                <div className={`text-[10px] mt-4 font-mono font-medium tracking-widest ${getStatusColor(status)} flex items-center gap-2`}>
                    <span className="opacity-40 uppercase">DELTA</span> {trend}
                </div>
            </div>

            {/* Decoration: Subtle Liquid line at bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--signal-cyan)] to-transparent opacity-10" />
        </div>
    );
};

const InsightFeedWidget = ({ items }: WidgetProps) => (
    <div className="p-8 rounded-[2rem] surface-immaculate glass-prism-edge h-full relative overflow-hidden">
        <div className="absolute inset-px rounded-[2rem] border border-white/50 pointer-events-none" />

        <div className="flex items-center justify-between mb-8">
            <h3 className="text-[10px] font-bold text-[var(--text-mono)] uppercase tracking-[0.2em] opacity-50">Cognition Engine / Logs</h3>
            <div className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-[var(--signal-green)] animate-pulse" />
                <div className="text-[9px] font-mono text-[var(--text-mono)] opacity-40 tracking-widest">LIVE</div>
            </div>
        </div>

        <div className="space-y-2 relative z-10">
            {items.map((item: any) => (
                <div key={item.id} className="flex gap-4 items-baseline p-3 -mx-3 rounded-xl hover:bg-white/40 transition-all duration-500 ease-[var(--ease-magnetic)] group border border-transparent hover:border-white/40">
                    <div className={`w-1 h-1 rounded-full transition-all duration-500 group-hover:scale-150 group-hover:shadow-[0_0_10px_currentColor] ${item.type === 'system' ? 'bg-blue-500/60 text-blue-500' :
                        item.type === 'opportunity' ? 'bg-[var(--signal-cyan)] text-[var(--signal-cyan)]' :
                            'bg-[var(--signal-green)] text-[var(--signal-green)]'
                        }`} />
                    <div className="flex-1 flex justify-between items-baseline">
                        <p className="text-sm text-[var(--text-primary)] font-medium tracking-tight opacity-80 group-hover:opacity-100 transition-opacity">{item.text}</p>
                        <span className="text-[9px] text-[var(--text-mono)] font-mono opacity-40 ml-4 whitespace-nowrap">{item.time}</span>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const ActionPanelWidget = ({ title, actions }: WidgetProps) => (
    <div className="p-8 rounded-[2rem] surface-immaculate glass-prism-edge h-full relative overflow-hidden group">

        {/* Ambient Glow for 'Active' feel */}
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-cyan-400/5 blur-[100px] rounded-full pointer-events-none mix-blend-multiply transition-opacity duration-1000 opacity-40 group-hover:opacity-80" />

        <h3 className="text-[10px] font-bold text-[var(--text-mono)] uppercase tracking-[0.2em] mb-8 relative z-10 opacity-50">{title}</h3>

        <div className="flex flex-col gap-3 relative z-10">
            {actions.map((action: any) => (
                <button
                    key={action.intent}
                    className="w-full py-4 px-6 rounded-2xl bg-white/40 hover:bg-white/80 border border-white/40 hover:border-white text-[var(--text-primary)] text-sm font-semibold transition-all duration-500 ease-[var(--ease-magnetic)] text-left flex items-center justify-between group/btn shadow-sm hover:shadow-lg hover:-translate-y-0.5"
                >
                    {action.label}
                    <svg className="w-3.5 h-3.5 text-[var(--text-secondary)] group-hover/btn:text-[var(--text-primary)] group-hover/btn:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            ))}
        </div>
    </div>
);

import { BioChart } from './BioChart';

const GlobalBriefingWidget = ({ news, context }: WidgetProps) => (
    <div className="p-8 rounded-[2rem] surface-immaculate glass-prism-edge h-full relative overflow-hidden flex flex-col justify-between group">
        <div className="absolute inset-px rounded-[2rem] border border-white/50 pointer-events-none" />

        {/* Header: Location & Weather */}
        <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
                <div className="text-[10px] font-bold text-[var(--text-mono)] tracking-[0.2em] uppercase opacity-50">GLOBAL CONTEXT</div>
                <div className="text-xl font-bold text-[var(--text-primary)] mt-1">{context?.location?.split(',')[0] || 'Unknown Sector'}</div>
            </div>
            <div className="text-right">
                <div className="text-2xl font-light text-[var(--signal-cyan)]">
                    {context?.temperature ? `${context.temperature}°C` : '--'}
                </div>
                <div className="text-[10px] uppercase tracking-widest opacity-60">{context?.condition || 'Scanning...'}</div>
            </div>
        </div>

        {/* News Feed */}
        <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--signal-amber)] animate-pulse" />
                <div className="text-[9px] font-mono text-[var(--text-mono)] tracking-widest opacity-60">SIGNAL INTERCEPT</div>
            </div>
            <div className="space-y-3">
                {news?.slice(0, 3).map((item: any, i: number) => (
                    <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className="block group/link">
                        <div className="text-sm font-medium text-[var(--text-primary)] leading-snug group-hover/link:text-[var(--signal-cyan)] transition-colors truncate">
                            {item.title}
                        </div>
                        <div className="text-[9px] text-[var(--text-mono)] mt-0.5 opacity-50 flex justify-between">
                            <span>SOURCE: {item.source?.toUpperCase()}</span>
                            <span>▲ {item.score}</span>
                        </div>
                    </a>
                ))}
            </div>
        </div>

        {/* Decorative Map Grid */}
        <div className="absolute inset-0 opacity-5 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle, #06B6D4 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        />
    </div>
);



const BioChartWidget = ({ label, data, color }: WidgetProps) => (
    <div className="p-8 rounded-[2rem] surface-immaculate glass-prism-edge h-full relative overflow-hidden flex flex-col group hover:bg-white/80 transition-colors duration-700">
        <div className="absolute inset-px rounded-[2rem] border border-white/50 pointer-events-none" />

        <div className="flex justify-between items-center mb-8">
            <div className="text-[10px] font-bold text-[var(--text-mono)] tracking-[0.2em] uppercase opacity-50">{label}</div>
            <div className="px-2 py-0.5 rounded-full border border-[var(--text-mono)]/10 text-[9px] font-mono text-[var(--text-mono)] opacity-50 flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-[var(--signal-cyan)] animate-pulse" />
                REALTIME
            </div>
        </div>

        <div className="flex-1 w-full min-h-[140px] relative transition-transform duration-700 ease-[var(--ease-fluid)] group-hover:scale-[1.02]">
            <BioChart data={data} color={color} />
        </div>
    </div>
);

// Map
const WIDGET_MAP: { [key: string]: React.FC<WidgetProps> } = {
    'header': HeaderWidget,
    'metric-card': MetricCardWidget,
    'insight-feed': InsightFeedWidget,
    'action-panel': ActionPanelWidget,
    'bio-chart': BioChartWidget,
    'global-briefing': GlobalBriefingWidget,
};

// Renderer
export default function WidgetRenderer({ config }: { config: WidgetConfig }) {
    const Component = WIDGET_MAP[config.type];

    if (!Component) {
        return (
            <div className={`md:col-span-${config.colSpan || 12} p-4 rounded-xl bg-red-500/5 border border-red-500/20 text-red-400 text-xs font-mono`}>
                Error: Widget type "{config.type}" not found.
            </div>
        );
    }

    // Staggered Crystallization Animation
    return (
        <div className={`md:col-span-${config.colSpan || 12} animate-crystallize`} style={{ animationDelay: `${Math.random() * 0.3}s` }}>
            <HolographicTilt>
                <Component {...config.props} />
            </HolographicTilt>
        </div>
    );
}
