import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layout, PenTool, PlusCircle } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50';

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-gray-900">
            <Layout className="w-6 h-6 text-blue-600" />
            <span>SEO Blog<span className="text-blue-600">Gen</span></span>
          </Link>

          <nav className="flex space-x-4">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/')}`}
            >
              Blog
            </Link>
            <Link 
              to="/admin" 
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive('/admin')}`}
            >
              <PlusCircle className="w-4 h-4" />
              Generate Post
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
