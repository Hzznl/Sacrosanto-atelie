import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import { Button } from '@/components/ui/button';
import { blogPosts } from '@/data/blog';

const blogCategories = ["Todos", ...new Set(blogPosts.map(p => p.category))];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [filteredPosts, setFilteredPosts] = useState(blogPosts);

  useEffect(() => {
    if (selectedCategory === "Todos") {
      setFilteredPosts(blogPosts);
    } else {
      setFilteredPosts(blogPosts.filter(post => post.category === selectedCategory));
    }
  }, [selectedCategory]);

  return (
    <PageTransition>
      <Helmet>
        <title>Blog Devocional - Sacrosanto Ateliê</title>
        <meta name="description" content="Artigos sobre santos, datas comemorativas e bastidores do ateliê. Conheça mais sobre a arte sacra e devoção católica." />
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#4a2e2a]">Blog Devocional</h1>
          <p className="mt-4 text-lg text-stone-600">Um espaço para aprofundar a fé e conhecer nossa arte.</p>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-12">
            {blogCategories.map(category => (
                <Button 
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    variant={selectedCategory === category ? 'solid' : 'outline'}
                    className={selectedCategory === category ? 'bg-[#4a2e2a] text-white' : 'text-[#4a2e2a] border-[#4a2e2a]'}
                >
                    {category}
                </Button>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map(post => (
                <motion.div 
                    key={post.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col"
                    whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)" }}
                >
                    <Link to={`/blog/${post.slug}`} className="block">
                        <div className="aspect-video w-full overflow-hidden">
                            <img  
                                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                                alt={post.title}
                             src="https://images.unsplash.com/photo-1512932503744-92c247fc46e5" />
                        </div>
                    </Link>
                    <div className="p-6 flex flex-col flex-grow">
                        <p className="text-sm text-stone-500 mb-2">{post.category}</p>
                        <Link to={`/blog/${post.slug}`}>
                            <h3 className="text-lg font-semibold text-[#4a2e2a] mb-3 flex-grow">{post.title}</h3>
                        </Link>
                        <p className="text-sm text-stone-600 line-clamp-3 mb-4">{post.excerpt}</p>
                        <div className="text-xs text-stone-400 flex items-center justify-between mt-auto">
                            <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(post.date).toLocaleDateString('pt-BR')}</span>
                            <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Blog;