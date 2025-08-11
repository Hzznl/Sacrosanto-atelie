import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { ArrowLeft, Plus, Minus, ShoppingCart, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { toast } from '@/components/ui/use-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(product?.images[0] || '');
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-sacred-brown mb-4">Produto não encontrado</h1>
          <Button asChild>
            <Link to="/loja">Voltar à Loja</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const productWithOptions = {
      ...product,
      selectedSize,
      id: `${product.id}-${selectedSize}` // Unique ID for different sizes
    };
    addToCart(productWithOptions, quantity);
  };

  const handleAddToWishlist = () => {
    toast({
      title: "🚧 Esta funcionalidade ainda não foi implementada—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  const relatedProducts = products.filter(p => 
    p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  return (
    <div>
      <Helmet>
        <title>{product.name} - Sacrosanto Ateliê | Imagem Sacra Artesanal</title>
        <meta name="description" content={`${product.description} Imagem sacra artesanal feita à mão. Preço: R$ ${product.price.toFixed(2).replace('.', ',')}`} />
      </Helmet>

      <section className="py-4 bg-warm-white border-b border-gold-accent/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" className="text-gold-accent hover:text-sacred-brown">
            <Link to="/loja">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar à Loja
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-16 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-square overflow-hidden rounded-lg sacred-shadow mb-4">
                <img  
                  src={mainImage}
                  alt={`Imagem sacra de ${product.name} artesanal`}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <div 
                      key={index} 
                      className={`aspect-square overflow-hidden rounded sacred-shadow cursor-pointer border-2 ${mainImage === image ? 'border-amber-500' : 'border-transparent'}`}
                      onClick={() => setMainImage(image)}
                    >
                      <img  
                        src={image}
                        alt={`${product.name} - vista ${index + 1}`}
                        className="w-full h-full object-cover hover:opacity-80 transition-opacity"
                      />
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <span className="text-sm text-gold-accent font-medium bg-gold-accent/10 px-3 py-1 rounded">
                  {product.category}
                </span>
                <h1 className="font-sacred text-3xl md:text-4xl font-bold text-sacred-brown mt-2 mb-4">
                  {product.name}
                </h1>
                <p className="text-3xl font-bold text-gold-accent mb-6">
                  R$ {product.price.toFixed(2).replace('.', ',')}
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-sacred-brown mb-2">Descrição</h3>
                <p className="text-light-brown leading-relaxed">
                  {product.description}
                </p>
              </div>

              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <h3 className="font-semibold text-sacred-brown mb-3">Tamanho</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <Button
                        key={size}
                        variant={selectedSize === size ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedSize(size)}
                        className={selectedSize === size 
                          ? "bg-gold-accent text-sacred-brown hover:bg-gold-accent/90" 
                          : "border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-sacred-brown"
                        }
                      >
                        {size}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-semibold text-sacred-brown mb-3">Quantidade</h3>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-sacred-brown"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-xl font-semibold text-sacred-brown w-12 text-center">
                    {quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    className="border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-sacred-brown"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <Button 
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  size="lg"
                  className="w-full bg-sacred-brown hover:bg-sacred-brown/90 text-warm-white disabled:opacity-50"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {product.inStock ? 'Adicionar ao Carrinho' : 'Indisponível'}
                </Button>
                
                <Button 
                  onClick={handleAddToWishlist}
                  variant="outline" 
                  size="lg"
                  className="w-full border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-sacred-brown"
                >
                  <Heart className="h-5 w-5 mr-2" />
                  Adicionar aos Favoritos
                </Button>
              </div>

              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${
                  product.inStock ? 'bg-green-500' : 'bg-red-500'
                }`}></div>
                <span className="text-sm text-light-brown">
                  {product.inStock ? 'Em estoque' : 'Fora de estoque'}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="py-16 stained-glass">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-sacred text-3xl font-bold text-sacred-brown mb-4">
                Produtos Relacionados
              </h2>
              <p className="text-lg text-light-brown">
                Outras imagens da categoria {product.category}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct, index) => (
                <motion.div
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="product-card sacred-shadow overflow-hidden group">
                    <div className="aspect-square overflow-hidden">
                      <img  
                        src={relatedProduct.images[0]}
                        alt={`Imagem sacra de ${relatedProduct.name} artesanal`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-sacred text-lg font-semibold text-sacred-brown mb-2">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-xl font-bold text-gold-accent mb-3">
                        R$ {relatedProduct.price.toFixed(2).replace('.', ',')}
                      </p>
                      <Button asChild variant="outline" className="w-full border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-sacred-brown">
                        <Link to={`/produto/${relatedProduct.id}`}>Ver Detalhes</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetail;