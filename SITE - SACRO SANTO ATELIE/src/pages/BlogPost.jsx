import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import { Button } from '@/components/ui/button';
import { blogPosts } from '@/data/blog';
import { useToast } from '@/components/ui/use-toast';

const BlogPost = () => {
  const { slug } = useParams();
  const { toast } = useToast();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <PageTransition>
        <div className="text-center py-20">
          <h1 className="text-2xl font-bold text-[#4a2e2a]">Artigo não encontrado</h1>
          <Button asChild className="mt-4 bg-[#4a2e2a] text-white hover:bg-amber-600">
            <Link to="/blog">Voltar ao Blog</Link>
          </Button>
        </div>
      </PageTransition>
    );
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link Copiado!",
      description: "O link do artigo foi copiado para a área de transferência.",
    });
  };

  return (
    <PageTransition>
      <Helmet>
        <title>{post.title} - Sacrosanto Ateliê</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <Button asChild variant="ghost" className="text-[#4a2e2a] hover:bg-amber-100">
              <Link to="/blog">
                <ArrowLeft size={18} className="mr-2" />
                Voltar ao Blog
              </Link>
            </Button>
          </div>
          <article>
            <header className="mb-8 text-center">
              <p className="text-sm text-amber-600 font-semibold mb-2">{post.category}</p>
              <h1 className="text-4xl font-bold text-[#4a2e2a] mb-4">{post.title}</h1>
              <div className="text-sm text-stone-500 flex items-center justify-center gap-4">
                <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(post.date).toLocaleDateString('pt-BR')}</span>
                <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
              </div>
            </header>
            <div className="aspect-video w-full overflow-hidden rounded-lg shadow-lg mb-8">
                <img  
                    class="w-full h-full object-cover" 
                    alt={post.title}
                 src="https://images.unsplash.com/photo-1615336523094-d786dac51efd" />
            </div>
            <div 
                className="prose lg:prose-xl max-w-none mx-auto text-stone-700"
                dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />').replace(/## (.*?)<br \/>/g, '<h2 class="text-2xl font-semibold text-[#4a2e2a] mt-8 mb-4">$1</h2>') }}
            />
            <div className="text-center mt-12">
                <Button onClick={handleShare} variant="outline" className="border-[#4a2e2a] text-[#4a2e2a]">
                    <Share2 size={18} className="mr-2" />
                    Compartilhar Artigo
                </Button>
            </div>
          </article>
        </div>
      </div>
    </PageTransition>
  );
};

export default BlogPost;