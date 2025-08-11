
import React from 'react';
import { Helmet } from 'react-helmet';
import PageTransition from '@/components/PageTransition';

const About = () => {
  return (
    <PageTransition>
      <Helmet>
        <title>Sobre Nós - Sacrosanto Ateliê</title>
        <meta name="description" content="Conheça a história e a missão do Sacrosanto Ateliê. Unimos espiritualidade, arte e devoção em cada peça artesanal que produzimos." />
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#4a2e2a]">Nossa História</h1>
            <p className="mt-4 text-lg text-stone-600 max-w-3xl mx-auto">Unindo espiritualidade, arte e devoção em cada peça.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                <img  class="w-full h-auto object-cover rounded-lg shadow-xl" alt="Mãos de um artesão pintando cuidadosamente uma estátua de santo" src="https://images.unsplash.com/photo-1696268388476-bd28601f416d" />
            </div>
            <div className="text-stone-700 space-y-4">
                <p>O Sacrosanto Ateliê nasceu de um profundo desejo de expressar a fé através da arte. Cada imagem que criamos é mais do que um objeto; é uma ponte para o sagrado, um convite à oração e à contemplação.</p>
                <p>Nosso processo é inteiramente manual, desde a modelagem inicial até os últimos detalhes da pintura. Acreditamos que esse cuidado artesanal deposita em cada peça uma energia única, um sopro de vida e devoção que pode ser sentido por quem a recebe.</p>
                <h2 className="text-2xl font-semibold text-[#4a2e2a] pt-4">Nossa Missão</h2>
                <p>Nossa missão é levar mais espiritualidade para os lares e corações, criando peças que não apenas decoram, mas também evangelizam e inspiram. Queremos que nossa arte seja um lembrete constante da beleza da fé e do amor divino.</p>
            </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default About;
  