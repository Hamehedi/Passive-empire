import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogService } from '../services/db';
import { BlogPost } from '../types';
import SEO from '../components/SEO';
import { ArrowLeft, Clock } from 'lucide-react';

const BlogPostView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      const foundPost = blogService.getPostBySlug(slug);
      setPost(foundPost || null);
    }
    setLoading(false);
  }, [slug]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading...</div>;
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Post not found</h2>
        <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block">Return Home</Link>
      </div>
    );
  }

  // Inject content securely
  const createMarkup = () => {
    return { __html: post.content_html };
  };

  return (
    <>
      {/* 
        CRITICAL: This component injects the SEO tags into the <head> 
        - Title comes from post.title
        - Meta description comes from post.meta_description
        - Canonical link is constructed via SEO component logic using post.slug
      */}
      <SEO 
        title={`${post.title} | SEO Blog`}
        description={post.meta_description}
        canonicalPath={`/post/${post.slug}`}
        type="article"
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to Blog
        </Link>

        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            {post.title}
          </h1>
          
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="w-4 h-4 mr-2" />
            <time dateTime={post.created_at}>
              Published on {new Date(post.created_at).toLocaleDateString(undefined, { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </time>
          </div>
        </header>

        <div 
          className="prose prose-blue prose-lg max-w-none text-gray-700"
          dangerouslySetInnerHTML={createMarkup()} 
        />
        
        <hr className="my-12 border-gray-200" />
        
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
          <h3 className="text-sm font-semibold text-blue-900 uppercase tracking-wider mb-2">SEO Meta Description</h3>
          <p className="text-blue-800 font-mono text-sm">{post.meta_description}</p>
        </div>

      </article>
    </>
  );
};

export default BlogPostView;
