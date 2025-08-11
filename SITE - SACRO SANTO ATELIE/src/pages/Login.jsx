import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import PageTransition from '@/components/PageTransition';
import { useToast } from "@/components/ui/use-toast";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock } from 'lucide-react';

const Login = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Login data submitted:", formData);
    toast({
      title: "Login Realizado!",
      description: "Seja bem-vindo(a) de volta! 🙏"
    });
    setFormData({ email: '', password: '' });
  };

  return (
    <PageTransition>
      <Helmet>
        <title>Login - Sacrosanto Ateliê</title>
        <meta name="description" content="Acesse sua conta no Sacrosanto Ateliê para ver seus pedidos e mais." />
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 flex justify-center items-center">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#4a2e2a]">Acessar Conta</h1>
            <p className="mt-4 text-lg text-stone-600">Que bom ver você novamente!</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-700">Email</label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Mail className="h-5 w-5 text-stone-400" />
                  </span>
                  <Input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="pl-10" placeholder="seu@email.com" />
                </div>
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-stone-700">Senha</label>
                <div className="relative mt-1">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Lock className="h-5 w-5 text-stone-400" />
                  </span>
                  <Input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required className="pl-10" placeholder="********" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="text-sm">
                  <Link to="/esqueci-senha" className="font-medium text-amber-600 hover:text-amber-500">
                    Esqueceu sua senha?
                  </Link>
                </div>
              </div>
              <div>
                <Button type="submit" className="w-full bg-[#4a2e2a] text-white hover:bg-amber-600 transition-colors">
                  Entrar
                </Button>
              </div>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm text-stone-600">
                Não tem uma conta?{' '}
                <Link to="/criar-conta" className="font-medium text-amber-600 hover:text-amber-500">
                  Crie uma agora
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Login;