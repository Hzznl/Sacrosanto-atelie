import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import PageTransition from '@/components/PageTransition';
import { useToast } from "@/components/ui/use-toast";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin } from 'lucide-react';
const Contact = () => {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const handleChange = e => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = e => {
    e.preventDefault();
    console.log("Form data submitted:", formData);
    toast({
      title: "Mensagem Enviada!",
      description: "Obrigado pelo seu contato. Retornaremos em breve. 🙏"
    });
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };
  return <PageTransition>
      <Helmet>
        <title>Contato - Sacrosanto Ateliê</title>
        <meta name="description" content="Entre em contato com o Sacrosanto Ateliê para dúvidas, sugestões ou orçamentos personalizados. Estamos à sua disposição para atendê-lo." />
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#4a2e2a]">Fale Conosco</h1>
          <p className="mt-4 text-lg text-stone-600">Tem alguma dúvida, sugestão ou pedido especial? Adoraríamos ouvir você.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700">Nome</label>
                  <Input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="mt-1" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700">Email</label>
                  <Input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-stone-700">Mensagem</label>
                  <Textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange} required className="mt-1"></Textarea>
                </div>
                <div>
                  <Button type="submit" className="w-full bg-[#4a2e2a] text-white hover:bg-amber-600 transition-colors">
                    Enviar Mensagem
                  </Button>
                </div>
              </form>
            </div>
            <div className="space-y-8">
                <div className="flex items-center gap-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                        <Phone className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-[#4a2e2a]">Telefone / WhatsApp</h3>
                        <p className="text-stone-600">(11) 99999-9999</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                        <Mail className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-[#4a2e2a]">Email</h3>
                        <p className="text-stone-600">contato@sacrosantoatelie.com</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-amber-100 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-[#4a2e2a]">Ateliê</h3>
                        <p className="text-stone-600">Maceió-AL (Visitas com agendamento)</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </PageTransition>;
};
export default Contact;