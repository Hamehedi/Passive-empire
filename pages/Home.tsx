import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { blogService } from '../services/db';
import { BlogPost } from '../types';
import SEO from '../components/SEO';
import { Calendar, ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    setPosts(blogService.getAllPosts());
  }, []);

  return (
    <>
      <SEO 
        title="Home | SEO Blog Generator" 
        description="Browse our latest articles generated with advanced AI and optimized for search engines."
        canonicalPath="/"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Latest Insights
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Explore articles generated and optimized for the web.
          </p>
        </div>

        <div className="space-y-10">
          {posts.map((post) => (
            <article key={post.id} className="relative flex flex-col bg-white p-8 rounded-2xl shadow-sm border border-gray-100 transition hover:shadow-md">
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <Calendar className="w-4 h-4 mr-2" />
                <time dateTime={post.created_at}>
                  {new Date(post.created_at).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </time>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                <Link to={`/post/${post.slug}`} className="hover:text-blue-600 transition-colors">
                  {post.title}
                </Link>
              </h2>
              
              <p className="text-gray-600 mb-6 line-clamp-3">
                {post.meta_description}
              </p>
              
              <Link 
                to={`/post/${post.slug}`}
                className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 mt-auto w-fit group"
              >
                Read Article
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          ))}

          {posts.length === 0 && (
            <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <p className="text-gray-500">No posts found. Go to Admin to generate one!</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
