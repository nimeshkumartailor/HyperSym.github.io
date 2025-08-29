import React from 'react';
import { Clock, User, Tag } from 'lucide-react';
import { blogPosts, categories } from '../data/mockBlogData';
import { BlogPost } from '../types/blog';

interface BlogGridProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const BlogGrid: React.FC<BlogGridProps> = ({ selectedCategory, onCategoryChange }) => {
  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  const BlogCard: React.FC<{ post: BlogPost; featured?: boolean }> = ({ post, featured = false }) => (
    <article className={`group cursor-pointer transition-all duration-500 hover:scale-105 ${
      featured ? 'md:col-span-2 lg:col-span-2' : ''
    }`}>
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-600 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10">
        <div className="relative overflow-hidden">
          <img 
            src={post.imageUrl} 
            alt={post.title}
            className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
              featured ? 'h-64 md:h-80' : 'h-48'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            post.category === 'technology' ? 'bg-blue-500 text-white' :
            post.category === 'development' ? 'bg-green-500 text-white' :
            post.category === 'design' ? 'bg-purple-500 text-white' :
            'bg-orange-500 text-white'
          }`}>
            {post.category}
          </div>
          {post.featured && (
            <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white text-xs font-bold uppercase tracking-wider">
              Featured
            </div>
          )}
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
          
          <h3 className={`font-bold text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors duration-300 ${
            featured ? 'text-2xl md:text-3xl' : 'text-xl'
          }`}>
            {post.title}
          </h3>
          
          <p className={`text-gray-300 line-clamp-3 mb-4 leading-relaxed ${
            featured ? 'text-lg' : 'text-base'
          }`}>
            {post.excerpt}
          </p>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="inline-flex items-center gap-1 px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded-md hover:bg-gray-700 transition-colors duration-200">
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">{new Date(post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <span className="text-blue-400 text-sm font-semibold group-hover:text-blue-300 transition-colors duration-300">
              Read More →
            </span>
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <section className="py-20 bg-gradient-to-br from-black via-gray-950 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Articles</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Dive into our curated collection of insights, tutorials, and industry analysis
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.slug)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === category.slug
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700 hover:border-gray-600'
              }`}
            >
              {category.name}
              <span className="ml-2 text-xs opacity-75">({category.count})</span>
            </button>
          ))}
        </div>

        {/* Featured Articles */}
        {featuredPosts.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></span>
              Featured Articles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post) => (
                <BlogCard key={post.id} post={post} featured={true} />
              ))}
            </div>
          </div>
        )}

        {/* Regular Articles */}
        {regularPosts.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-green-500 to-teal-600 rounded-full"></span>
              More Articles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-12 max-w-md mx-auto">
              <h3 className="text-2xl font-bold text-white mb-4">No Articles Found</h3>
              <p className="text-gray-400 mb-6">
                No articles match your current filter. Try selecting a different category.
              </p>
              <button
                onClick={() => onCategoryChange('all')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                View All Articles
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogGrid;