'use client';

import React from 'react';

type Props = {
    children: React.ReactNode;
    fallback?: React.ReactNode;
};

type State = {
    hasError: boolean;
};

/**
 * Lightweight error boundary to keep UI sections from crashing
 * if data shapes or render paths throw unexpectedly.
 */
export class ErrorBoundary extends React.Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error: unknown) {
        console.error('[ErrorBoundary] Caught render error:', error);
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback || (
                <div className="p-4 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-200 text-sm">
                    Recovering from a rendering issue. Please try again.
                </div>
            );
        }
        return this.props.children;
    }
}
