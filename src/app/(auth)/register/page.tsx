'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { User, Mail, Lock, ArrowRight, Store, ShoppingBag } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Checkbox } from '@/shared/components/ui/Checkbox';
import { Toaster, toast } from '@/shared/components/ui/Toast';

const schema = z
  .object({
    nome: z.string().min(2, 'Nome muito curto'),
    sobrenome: z.string().min(2, 'Sobrenome muito curto'),
    email: z.string().email('Email inválido'),
    password: z.string().min(8, 'Mínimo de 8 caracteres'),
    confirmPassword: z.string(),
    tipo: z.enum(['customer', 'seller']),
    termos: z.boolean().refine((val) => val === true, 'Aceite os termos para continuar'),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'As senhas não coincidem',
  });

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const [tipo, setTipo] = useState<'customer' | 'seller'>('customer');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { tipo: 'customer' },
  });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1200));
    toast.success('Conta criada!', 'Bem-vindo ao Mercatto!');
  };

  const setTipoHandler = (t: 'customer' | 'seller') => {
    setTipo(t);
    setValue('tipo', t);
  };

  return (
    <div className="min-h-screen flex">
      <Toaster />

      {/* Left panel */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex lg:w-2/5 relative bg-gradient-to-br from-[#1F2937] to-[#374151]
          flex-col justify-between p-12"
      >
        <Link href="/" className="relative z-10 flex items-center gap-2">
          <div className="w-8 h-8 bg-[#007C91] rounded-[8px] flex items-center justify-center">
            <span className="text-white font-black text-sm">M</span>
          </div>
          <span className="text-xl font-black text-white">Mercatto</span>
        </Link>

        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-white mb-4">
            Comece sua jornada no maior marketplace do Brasil
          </h2>
          <ul className="space-y-3">
            {[
              'Acesso a milhares de produtos exclusivos',
              'Checkout seguro e protegido',
              'Rastreamento em tempo real',
              'Suporte especializado 24/7',
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
                <div className="w-5 h-5 rounded-full bg-[#007C91] flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-white">✓</span>
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-xs text-white/40">
          © 2024 Mercatto. Todos os direitos reservados.
        </p>
      </motion.div>

      {/* Right — Form */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-[#FAFAFA] overflow-y-auto"
      >
        <div className="w-full max-w-lg py-8">
          <Link href="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-[#007C91] rounded-[8px] flex items-center justify-center">
              <span className="text-white font-black text-sm">M</span>
            </div>
            <span className="text-xl font-black text-[#007C91]">Mercatto</span>
          </Link>

          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1F2937] mb-2">
              Criar sua conta
            </h1>
            <p className="text-[#6B7280]">É grátis e leva menos de 2 minutos.</p>
          </div>

          {/* Account type selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { value: 'customer', label: 'Sou Cliente', icon: <ShoppingBag size={20} />, desc: 'Quero comprar produtos' },
              { value: 'seller', label: 'Sou Vendedor', icon: <Store size={20} />, desc: 'Quero vender produtos' },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTipoHandler(opt.value as 'customer' | 'seller')}
                className={[
                  'flex flex-col items-center gap-2 p-4 rounded-[14px] border-2 transition-all duration-200 text-center',
                  tipo === opt.value
                    ? 'border-[#007C91] bg-[#e6f5f8]'
                    : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]',
                ].join(' ')}
              >
                <span className={tipo === opt.value ? 'text-[#007C91]' : 'text-[#9CA3AF]'}>
                  {opt.icon}
                </span>
                <span className={`text-sm font-semibold ${tipo === opt.value ? 'text-[#007C91]' : 'text-[#1F2937]'}`}>
                  {opt.label}
                </span>
                <span className="text-xs text-[#9CA3AF]">{opt.desc}</span>
              </button>
            ))}
          </div>
          {errors.tipo && (
            <p className="text-xs text-[#EF4444] mb-4">{errors.tipo.message}</p>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Nome"
                placeholder="João"
                leftIcon={<User size={16} />}
                required
                error={errors.nome?.message}
                {...register('nome')}
              />
              <Input
                label="Sobrenome"
                placeholder="Silva"
                required
                error={errors.sobrenome?.message}
                {...register('sobrenome')}
              />
            </div>

            <Input
              label="Email"
              type="email"
              placeholder="seu@email.com"
              leftIcon={<Mail size={16} />}
              required
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Senha"
              type="password"
              placeholder="Mínimo 8 caracteres"
              leftIcon={<Lock size={16} />}
              required
              error={errors.password?.message}
              hint="Use letras maiúsculas, minúsculas e números"
              {...register('password')}
            />

            <Input
              label="Confirmar Senha"
              type="password"
              placeholder="Repita a senha"
              leftIcon={<Lock size={16} />}
              required
              error={errors.confirmPassword?.message}
              {...register('confirmPassword')}
            />

            <Checkbox
              label="Aceito os Termos de Uso e Política de Privacidade"
              description="Ao criar sua conta você concorda com nossos termos."
              error={errors.termos?.message}
              {...register('termos')}
            />

            <Button
              type="submit"
              loading={isSubmitting}
              fullWidth
              size="lg"
              rightIcon={<ArrowRight size={17} />}
            >
              Criar conta
            </Button>
          </form>

          <p className="text-center text-sm text-[#6B7280] mt-6">
            Já tem uma conta?{' '}
            <Link href="/login" className="text-[#007C91] font-semibold hover:underline">
              Entrar
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
