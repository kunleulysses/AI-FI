import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import { ArrowLeft, Share2 } from 'lucide-react';

async function getPost(slug: string) {
    const filePath = path.join(process.cwd(), 'src/data/blog-posts.json');
    try {
        const fileContents = fs.readFileSync(filePath, 'utf8');
        const posts = JSON.parse(fileContents);
        return posts.find((p: any) => p.slug === slug);
    } catch (e) {
        return null;
    }
}

export async function generateStaticParams() {
    const filePath = path.join(process.cwd(), 'src/data/blog-posts.json');
    try {
        const fileContents = fs.readFileSync(filePath, 'utf8');
        const posts = JSON.parse(fileContents);
        return posts.map((post: any) => ({
            slug: post.slug,
        }));
    } catch (e) {
        return [];
    }
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
    const post = await getPost(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <article className="min-h-screen bg-black text-white font-sans selection:bg-[var(--teal-1)] selection:text-black pt-32 pb-24">
            {/* Progress Bar (Simulated) */}
            <div className="fixed top-0 left-0 w-full h-1 bg-white/10 z-50">
                <div className="h-full bg-[var(--teal-1)] w-[30%]" />
            </div>

            <div className="max-w-3xl mx-auto px-6">
                <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-white mb-12 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    RETURN TO FEED
                </Link>

                <header className="mb-16">
                    <div className="flex gap-4 items-center mb-8">
                        <span className="px-3 py-1 rounded-full border border-[var(--teal-1)]/30 text-[var(--teal-1)] text-xs font-bold uppercase tracking-widest">
                            Intelligence Report
                        </span>
                        <span className="text-gray-500 text-xs font-mono">{post.readTime}</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
                        {post.title}
                    </h1>
                    <div className="flex items-center justify-between border-y border-white/10 py-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--teal-1)] to-blue-600" />
                            <div>
                                <div className="font-bold text-sm">AI-Fi Intelligence</div>
                                <div className="text-xs text-gray-500">System Generated • {new Date(post.date).toLocaleDateString()}</div>
                            </div>
                        </div>
                        <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                            <Share2 className="w-4 h-4" />
                        </button>
                    </div>
                </header>

                <div className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[var(--teal-1)] prose-img:rounded-2xl">
                    <ReactMarkdown>{post.content}</ReactMarkdown>
                </div>
            </div>
        </article>
    );
}
