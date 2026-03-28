'use client';

import { useKnowledgeDetail } from '@/hooks/useKnowledge';
import { useAuth } from '@/hooks/useAuth';
import { useRouter, useParams } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function KnowledgeDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { data: knowledge, isLoading, error } = useKnowledgeDetail(id);
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, authLoading, router]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">読み込み中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">
            ナレッジの読み込みに失敗しました
          </p>
          <Link
            href="/dashboard"
            className="text-blue-600 hover:text-blue-800"
          >
            ダッシュボードに戻る
          </Link>
        </div>
      </div>
    );
  }

  if (!knowledge) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href="/dashboard">
                <h1 className="text-xl font-bold text-gray-900">SmartBase</h1>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-6">
            <Link
              href="/dashboard"
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              ← ダッシュボードに戻る
            </Link>
          </div>

          <article className="bg-white shadow rounded-lg p-8">
            <header className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {knowledge.title}
              </h1>

              <div className="flex flex-wrap gap-2 mb-4">
                {knowledge.tags.map((tag) => (
                  <span
                    key={tag.id}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>

              <div className="text-sm text-gray-600 space-y-1">
                <p>作成者: {knowledge.author}</p>
                <p>
                  作成日:{' '}
                  {new Date(knowledge.created_at).toLocaleString('ja-JP')}
                </p>
                <p>
                  更新日:{' '}
                  {new Date(knowledge.updated_at).toLocaleString('ja-JP')}
                </p>
              </div>
            </header>

            <div className="markdown-body">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-3xl font-bold mt-6 mb-4 text-gray-900">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-2xl font-bold mt-6 mb-3 text-gray-900">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-xl font-bold mt-4 mb-2 text-gray-900">
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => (
                    <p className="mb-4 text-gray-700 leading-relaxed">
                      {children}
                    </p>
                  ),
                  ul: ({ children }) => (
                    <ul className="list-disc list-inside mb-4 space-y-2 text-gray-700">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="list-decimal list-inside mb-4 space-y-2 text-gray-700">
                      {children}
                    </ol>
                  ),
                  li: ({ children }) => (
                    <li className="ml-4">{children}</li>
                  ),
                  code: ({ inline, children, ...props }: any) =>
                    inline ? (
                      <code className="bg-gray-100 text-pink-600 px-1.5 py-0.5 rounded text-sm font-mono">
                        {children}
                      </code>
                    ) : (
                      <code
                        className="block bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono"
                        {...props}
                      >
                        {children}
                      </code>
                    ),
                  pre: ({ children }) => <div className="mb-4">{children}</div>,
                  a: ({ children, href }) => (
                    <a
                      href={href}
                      className="text-blue-600 hover:text-blue-800 underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {children}
                    </a>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600 mb-4">
                      {children}
                    </blockquote>
                  ),
                }}
              >
                {knowledge.content}
              </ReactMarkdown>
            </div>

            {knowledge.raw_input && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  元の入力
                </h2>
                <div className="bg-gray-50 rounded-md p-4">
                  <p className="whitespace-pre-wrap text-sm text-gray-700">
                    {knowledge.raw_input}
                  </p>
                </div>
              </div>
            )}
          </article>
        </div>
      </main>
    </div>
  );
}
