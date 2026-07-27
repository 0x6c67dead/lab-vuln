'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Home } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';
import { Checkbox } from '@/shared/components/ui/Checkbox';
import { toast } from '@/shared/components/ui/Toast';
import { Toaster } from '@/shared/components/ui/Toast';

const schema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter ao menos 6 caracteres'),
  remember: z.boolean().optional(),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 1000));
    toast.success('Login realizado!', 'Bem-vindo ao Mercatto.');
  };

  return (
    <div className="min-h-screen flex">
      <Toaster />

      {/* Left — Illustration */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-[#007C91] via-[#006b7d] to-[#004f5c] flex-col justify-between p-12"
      >
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 30% 70%, #EFD9B4 0%, transparent 50%)',
            }}
          />
        </div>

        <Link href="/" className="relative z-10 flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-[8px] flex items-center justify-center">
            <span className="text-white font-black text-sm">M</span>
          </div>
          <span className="text-xl font-black text-white">Mercatto</span>
        </Link>

        <div className="relative z-10">
          <div className="relative h-64 w-full mb-8 rounded-[20px] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80"
              alt="Shopping experience"
              fill
              className="object-cover"
            />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">
            O marketplace que você confia
          </h2>
          <p className="text-white/70 text-base leading-relaxed">
            Mais de 50.000 clientes satisfeitos e 1.200 vendedores parceiros. 
            Compre com segurança, agilidade e confiança.
          </p>

          <div className="flex items-center gap-6 mt-8">
            {[
              { value: '50k+', label: 'Clientes' },
              { value: '1.2k', label: 'Vendedores' },
              { value: '4.9★', label: 'Avaliação' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="text-xs text-white/60">{s.label}</p>
              </div>
            ))}
          </div>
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
        className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-[#FAFAFA]"
      >
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-[#007C91] rounded-[8px] flex items-center justify-center">
              <span className="text-white font-black text-sm">M</span>
            </div>
            <span className="text-xl font-black text-[#007C91]">Mercatto</span>
          </Link>

          <div className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1F2937] mb-2">
              Bem-vindo de volta
            </h1>
            <p className="text-[#6B7280]">
              Entre na sua conta para continuar comprando.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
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
              placeholder="••••••••"
              leftIcon={<Lock size={16} />}
              required
              error={errors.password?.message}
              {...register('password')}
            />

            <div className="flex items-center justify-between">
              <Checkbox label="Manter conectado" {...register('remember')} />
              <Link
                href="/esqueci-senha"
                className="text-sm text-[#007C91] hover:underline font-medium"
              >
                Esqueci minha senha
              </Link>
            </div>

            <Button
              type="submit"
              loading={isSubmitting}
              fullWidth
              size="lg"
              rightIcon={<ArrowRight size={17} />}
            >
              Entrar
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E5E7EB]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[#FAFAFA] px-4 text-xs text-[#9CA3AF]">ou continue com</span>
            </div>
          </div>

          <Button
            variant="outline"
            fullWidth
            size="lg"
            leftIcon={<Home size={17} />}
            onClick={() => toast.info('Em breve!', 'Login com Google será implementado.')}
          >
            Entrar com Google
          </Button>

          <p className="text-center text-sm text-[#6B7280] mt-6">
            Não tem uma conta?{' '}
            <Link href="/register" className="text-[#007C91] font-semibold hover:underline">
              Criar conta grátis
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
