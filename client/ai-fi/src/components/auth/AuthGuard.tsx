'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Loader2 } from 'lucide-react';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();
    const [showContent, setShowContent] = useState(false);

    useEffect(() => {
        if (!isLoading) {
            if (!isAuthenticated) {
                // Determine where to redirect based on current path logic if needed
                // For now, strict redirect to login
                router.push('/login');
            } else {
                setShowContent(true);
            }
        }
    }, [isAuthenticated, isLoading, router]);

    if (isLoading || !showContent) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-8 h-8 text-teal-500 animate-spin" />
                    <p className="text-slate-400 text-sm font-medium tracking-wide uppercase">Verifying Clearance...</p>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
