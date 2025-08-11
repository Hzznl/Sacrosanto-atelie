
import React from 'react';
import { Helmet } from 'react-helmet';
import PageTransition from '@/components/PageTransition';

const Home = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>Sacrosanto Ateliê - A Fé Moldada em Cada Detalhe</title>
        <meta name="description" content="Ateliê artesanal de imagens de santos católicos. Peças únicas, feitas à mão com devoção e arte para fortalecer sua fé." />
      </Helmet>
      <div className="w-full h-[60vh] md:h-[80vh] bg-cover bg-center bg-fixed relative flex items-center justify-center text-white" style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))`}}>
        <img  class="absolute inset-0 w-full h-full object-cover -z-10" alt="Artesão esculpindo uma imagem sacra em madeira" src="https://images.unsplash.com/photo-1687249896920-421b40dbcf34" />
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-shadow-lg" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.7)'}}>A fé moldada em cada detalhe.</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-shadow" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.7)'}}>Peças artesanais que inspiram devoção e arte.</p>
        </div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center text-[#4a2e2a] mb-12">Nossos Destaques</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <h3 className="text-xl font-semibold text-[#4a2e2a] mb-2">Santos Tradicionais</h3>
                <p className="text-stone-600">Imagens clássicas que representam a fé e a tradição católica.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <h3 className="text-xl font-semibold text-[#4a2e2a] mb-2">Presentes com Significado</h3>
                <p className="text-stone-600">Surpreenda quem você ama com um presente que toca a alma.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                <h3 className="text-xl font-semibold text-[#4a2e2a] mb-2">Peças Personalizadas</h3>
                <p className="text-stone-600">Criamos a imagem do seu santo de devoção sob encomenda.</p>
            </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Home;
  