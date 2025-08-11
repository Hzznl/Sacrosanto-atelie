import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Send, MessageCircle } from 'lucide-react';
import PageTransition from '@/components/PageTransition';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';

const CustomOrder = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    saint: '',
    size: '',
    observations: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Orçamento Solicitado!",
      description: "Recebemos seu pedido. Entraremos em contato em breve pelo seu e-mail. 🙏",
    });
    setFormData({ name: '', email: '', phone: '', saint: '', size: '', observations: '' });
  };

  const handleWhatsAppSubmit = () => {
    if (!formData.name || !formData.saint) {
      toast({
        title: "Informações necessárias",
        description: "Por favor, preencha pelo menos seu nome e o santo desejado para continuar no WhatsApp.",
        variant: "destructive"
      });
      return;
    }

    const message = `Olá! Gostaria de solicitar um orçamento para uma imagem personalizada:
*Nome:* ${formData.name}
*Santo Desejado:* ${formData.saint}
${formData.phone ? `*Telefone:* ${formData.phone}` : ''}
${formData.size ? `*Tamanho Aproximado:* ${formData.size}` : ''}
${formData.observations ? `*Observações:* ${formData.observations}` : ''}
Aguardo o retorno!`;

    const phoneNumber = "5511999999999";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <PageTransition>
      <Helmet>
        <title>Orçamentos Personalizados - Sacrosanto Ateliê</title>
        <meta name="description" content="Solicite um orçamento para uma imagem sacra personalizada. Criamos a peça dos seus sonhos, com a sua devoção." />
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#4a2e2a]">Orçamentos Personalizados</h1>
          <p className="mt-4 text-lg text-stone-600 max-w-3xl mx-auto">Dê vida à sua devoção. Criamos a imagem do seu santo preferido, sob medida para você.</p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-semibold text-[#4a2e2a] mb-6">Detalhes do Pedido</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-stone-700">Nome*</label>
                            <Input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-stone-700">Email*</label>
                            <Input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-stone-700">Telefone / WhatsApp</label>
                        <Input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-stone-700">Santo Desejado*</label>
                        <Input type="text" name="saint" value={formData.saint} onChange={handleInputChange} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-stone-700">Tamanho Aproximado (cm)</label>
                        <Input type="text" name="size" value={formData.size} onChange={handleInputChange} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-stone-700">Observações</label>
                        <Textarea name="observations" rows="4" value={formData.observations} onChange={handleInputChange} placeholder="Descreva detalhes, referências ou qualquer informação que nos ajude a criar sua peça." />
                    </div>
                    <div className="space-y-3">
                        <Button type="submit" className="w-full bg-[#4a2e2a] text-white hover:bg-amber-600">
                            <Send size={18} className="mr-2" />
                            Solicitar Orçamento por Email
                        </Button>
                        <Button type="button" onClick={handleWhatsAppSubmit} variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700">
                            <MessageCircle size={18} className="mr-2" />
                            Continuar no WhatsApp
                        </Button>
                    </div>
                </form>
            </div>
            <div className="space-y-6">
                <img  class="w-full h-auto object-cover rounded-lg shadow-xl" alt="Artesão finalizando os detalhes de uma escultura de anjo" src="https://images.unsplash.com/photo-1686052894798-6e91ab850130" />
                <div className="text-stone-700">
                    <h3 className="text-xl font-semibold text-[#4a2e2a] mb-2">Como funciona?</h3>
                    <ol className="list-decimal list-inside space-y-2">
                        <li>Preencha o formulário com o máximo de detalhes.</li>
                        <li>Nossa equipe analisará seu pedido com carinho.</li>
                        <li>Enviaremos um orçamento detalhado em até 48h.</li>
                        <li>Após sua aprovação, a magia começa em nosso ateliê!</li>
                    </ol>
                </div>
            </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default CustomOrder;