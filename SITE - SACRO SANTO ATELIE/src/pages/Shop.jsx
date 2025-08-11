import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import { products, categories } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <motion.div 
            className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group"
            whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)" }}
        >
            <Link to={`/produto/${product.id}`} className="block">
                <div className="aspect-square w-full overflow-hidden">
                    <img
                        src={product.images[0]}
                        alt={`Imagem de ${product.name}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                    />
                </div>
            </Link>
            <div className="p-4 flex flex-col flex-grow">
                <Link to={`/produto/${product.id}`}>
                    <h3 className="text-lg font-semibold text-[#4a2e2a] truncate">{product.name}</h3>
                </Link>
                <p className="text-sm text-stone-500 mb-3">{product.category}</p>
                <p className="text-xl font-bold text-amber-600 mt-auto mb-4">
                    R$ {product.price.toFixed(2).replace('.', ',')}
                </p>
                <Button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-[#4a2e2a] text-white hover:bg-amber-600 transition-colors"
                >
                    <ShoppingCart size={18} className="mr-2" />
                    Adicionar ao Carrinho
                </Button>
            </div>
        </motion.div>
    );
};

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <PageTransition>
      <Helmet>
        <title>Loja - Sacrosanto Ateliê</title>
        <meta name="description" content="Explore nossa coleção de imagens de santos católicos artesanais. Encontre a peça perfeita para seu altar, para presentear ou para sua devoção pessoal." />
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#4a2e2a]">Nossa Loja</h1>
            <p className="mt-4 text-lg text-stone-600">Encontre a peça que toca seu coração.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mb-12">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" size={20} />
                <Input 
                    type="text"
                    placeholder="Buscar por nome do santo..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full !border-stone-300 focus:!ring-amber-500"
                />
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
                {categories.map(category => (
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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
        {filteredProducts.length === 0 && (
            <div className="text-center col-span-full py-16">
                <p className="text-xl text-stone-500">Nenhum produto encontrado.</p>
                <p className="text-stone-400 mt-2">Tente ajustar sua busca ou filtro.</p>
            </div>
        )}
      </div>
    </PageTransition>
  );
};

export default Shop;