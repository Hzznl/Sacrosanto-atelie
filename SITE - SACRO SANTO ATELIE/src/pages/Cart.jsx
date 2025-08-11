
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCart } from '@/context/CartContext';
import { toast } from '@/components/ui/use-toast';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Carrinho vazio",
        description: "Adicione produtos ao carrinho antes de finalizar a compra.",
      });
      return;
    }

    // Simulate checkout process
    toast({
      title: "🚧 Esta funcionalidade ainda não foi implementada—mas não se preocupe! Você pode solicitá-la no seu próximo prompt! 🚀"
    });
  };

  const handleContinueShopping = () => {
    // This will be handled by Link component
  };

  if (cartItems.length === 0) {
    return (
      <div>
        <Helmet>
          <title>Carrinho - Sacrosanto Ateliê | Seu Carrinho de Compras</title>
          <meta name="description" content="Seu carrinho de compras está vazio. Explore nossa coleção de imagens sacras artesanais e adicione suas peças favoritas." />
        </Helmet>

        <div className="min-h-screen flex items-center justify-center bg-warm-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6"
          >
            <div className="w-24 h-24 bg-gold-gradient rounded-full flex items-center justify-center mx-auto">
              <ShoppingBag className="h-12 w-12 text-sacred-brown" />
            </div>
            <h1 className="font-sacred text-3xl font-bold text-sacred-brown">
              Seu carrinho está vazio
            </h1>
            <p className="text-lg text-light-brown max-w-md mx-auto">
              Explore nossa coleção de imagens sacras artesanais e encontre a peça perfeita para sua devoção.
            </p>
            <Button asChild size="lg" className="bg-gold-accent hover:bg-gold-accent/90 text-sacred-brown font-semibold">
              <Link to="/loja">
                Explorar Produtos
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Helmet>
        <title>Carrinho ({cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'}) - Sacrosanto Ateliê</title>
        <meta name="description" content={`Seu carrinho possui ${cartItems.length} ${cartItems.length === 1 ? 'item' : 'itens'}. Finalize sua compra de imagens sacras artesanais.`} />
      </Helmet>

      {/* Header */}
      <section className="py-16 sacred-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-sacred text-4xl md:text-5xl font-bold text-warm-white mb-4">
              Seu Carrinho
            </h1>
            <p className="text-xl text-warm-white/90">
              {cartItems.length} {cartItems.length === 1 ? 'item' : 'itens'} selecionado{cartItems.length === 1 ? '' : 's'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-16 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-sacred text-2xl font-bold text-sacred-brown">
                  Itens do Carrinho
                </h2>
                <Button 
                  onClick={clearCart}
                  variant="outline" 
                  size="sm"
                  className="border-red-300 text-red-600 hover:bg-red-50"
                >
                  Limpar Carrinho
                </Button>
              </div>

              {cartItems.map((item, index) => (
                <motion.div
                  key={`${item.id}-${item.selectedSize || ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card className="sacred-shadow">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row gap-4">
                        {/* Product Image */}
                        <div className="w-full sm:w-24 h-24 flex-shrink-0">
                          <img  
                            alt={`Imagem sacra de ${item.name}`}
                            className="w-full h-full object-cover rounded"
                           src="https://images.unsplash.com/photo-1703153310831-a3617d768194" />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 space-y-2">
                          <h3 className="font-sacred text-lg font-semibold text-sacred-brown">
                            {item.name}
                          </h3>
                          {item.selectedSize && (
                            <p className="text-sm text-light-brown">
                              Tamanho: {item.selectedSize}
                            </p>
                          )}
                          <p className="text-xl font-bold text-gold-accent">
                            R$ {item.price.toFixed(2).replace('.', ',')}
                          </p>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-3">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-sacred-brown"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="text-lg font-semibold text-sacred-brown w-8 text-center">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-sacred-brown"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Remove Button */}
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => removeFromCart(item.id)}
                          className="border-red-300 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card className="sacred-shadow sticky top-8">
                  <CardContent className="p-6 space-y-6">
                    <h2 className="font-sacred text-2xl font-bold text-sacred-brown">
                      Resumo do Pedido
                    </h2>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-light-brown">Subtotal:</span>
                        <span className="font-semibold text-sacred-brown">
                          R$ {getCartTotal().toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-light-brown">Frete:</span>
                        <span className="font-semibold text-green-600">Grátis</span>
                      </div>
                      <div className="border-t border-gold-accent/20 pt-3">
                        <div className="flex justify-between">
                          <span className="font-sacred text-lg font-bold text-sacred-brown">Total:</span>
                          <span className="font-sacred text-xl font-bold text-gold-accent">
                            R$ {getCartTotal().toFixed(2).replace('.', ',')}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button 
                        onClick={handleCheckout}
                        size="lg"
                        className="w-full bg-sacred-brown hover:bg-sacred-brown/90 text-warm-white"
                      >
                        Finalizar Compra
                      </Button>
                      
                      <Button asChild variant="outline" size="lg" className="w-full border-gold-accent text-gold-accent hover:bg-gold-accent hover:text-sacred-brown">
                        <Link to="/loja">
                          <ArrowLeft className="h-4 w-4 mr-2" />
                          Continuar Comprando
                        </Link>
                      </Button>
                    </div>

                    <div className="text-center text-sm text-light-brown">
                      <p>Pagamento seguro</p>
                      <p>Frete grátis para todo o Brasil</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cart;
