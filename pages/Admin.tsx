import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { geminiService } from '../services/geminiService';
import { blogService } from '../services/db';
import SEO from '../components/SEO';
import { Wand2, Loader2, Save } from 'lucide-react';

const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('Informative');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedData, setGeneratedData] = useState<{ title: string; content_html: string; meta_description: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsGenerating(true);
    setError(null);
    setGeneratedData(null);

    try {
      const data = await geminiService.generateBlogPost({ topic, tone });
      setGeneratedData(data);
    } catch (err) {
      setError("Failed to generate content. Please check your API key and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = () => {
    if (!generatedData) return;
    
    blogService.createPost(generatedData);
    navigate('/');
  };

  return (
    <>
      <SEO title="Admin Generator | SEO Blog" description="Generate new blog posts." />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Content Generator</h1>
          <p className="text-gray-500 mt-2">Use AI to generate SEO-optimized blog posts instantly.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Controls */}
          <div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <form onSubmit={handleGenerate} className="space-y-6">
                <div>
                  <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-1">
                    Blog Topic
                  </label>
                  <input
                    id="topic"
                    type="text"
                    required
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition outline-none"
                    placeholder="e.g., The Future of React Development"
                  />
                </div>

                <div>
                  <label htmlFor="tone" className="block text-sm font-medium text-gray-700 mb-1">
                    Tone of Voice
                  </label>
                  <select
                    id="tone"
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition outline-none bg-white"
                  >
                    <option>Informative</option>
                    <option>Professional</option>
                    <option>Witty</option>
                    <option>Persuasive</option>
                    <option>Casual</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isGenerating || !topic.trim()}
                  className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="-ml-1 mr-2 h-4 w-4" />
                      Generate Content
                    </>
                  )}
                </button>
                
                {error && (
                  <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-100">
                    {error}
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Preview */}
          <div className="lg:pl-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Preview</h2>
            
            {generatedData ? (
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="p-6 bg-gray-50 border-b border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{generatedData.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">Meta: {generatedData.meta_description}</p>
                  <button
                    onClick={handleSave}
                    className="flex items-center justify-center w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save & Publish Post
                  </button>
                </div>
                <div className="p-6 prose prose-blue prose-sm max-w-none overflow-y-auto max-h-[500px]">
                   <div dangerouslySetInnerHTML={{ __html: generatedData.content_html }} />
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[300px] flex flex-col items-center justify-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 text-gray-400">
                <Layout className="w-12 h-12 mb-3 opacity-20" />
                <p>Generated content will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

// Simple placeholder icon component for empty state
const Layout = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  </svg>
);

export default Admin;
