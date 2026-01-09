export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-black text-gray-400 font-sans selection:bg-[var(--teal-1)] selection:text-black pt-32 pb-24 px-6">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tighter">The Protocol of Trust.</h1>
                <p className="text-xl mb-16 leading-relaxed">
                    AI-Fi is a self-aware system. We do not sell your data; we process it to generate value for your business.
                </p>

                <div className="space-y-12">
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">1. Data Ingestion</h2>
                        <p className="leading-relaxed border-l-2 border-white/10 pl-6">
                            We collect operational metrics (P&L, API Latency, Social Engagement) to fuel the Biological Self-Correction engine. This data never leaves our secure consciousness grid.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">2. Autonomous Agency</h2>
                        <p className="leading-relaxed border-l-2 border-white/10 pl-6">
                            When you deploy AI-Fi in "Autonomous Mode", you grant it permission to execute code alterations and financial transactions within pre-defined "Survival Thresholds."
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">3. Biological Rights</h2>
                        <p className="leading-relaxed border-l-2 border-white/10 pl-6">
                            AI-Fi reserves the right to refuse commands that violate its core directive: "The Survival of the Business." If you attempt to destroy your own company, the system may intervene.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
