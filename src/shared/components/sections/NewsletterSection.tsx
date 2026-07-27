'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section className="py-20 bg-[#FAFAFA]">
      <div className="container-app">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-[#1F2937] to-[#374151] rounded-[24px]
            overflow-hidden p-8 md:p-14"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'radial-gradient(circle at 80% 50%, #007C91 0%, transparent 60%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-[14px]
              bg-[#007C91] mb-6">
              <Mail size={24} className="text-white" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Fique por dentro das ofertas
            </h2>
            <p className="text-white/60 mb-8">
              Cadastre seu email e receba as melhores ofertas, novidades exclusivas 
              e lançamentos diretamente na sua caixa de entrada.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3"
              >
                <CheckCircle2 size={48} className="text-[#22C55E]" />
                <p className="text-white font-semibold text-lg">Inscrito com sucesso!</p>
                <p className="text-white/60 text-sm">
                  Você receberá nossas melhores ofertas em breve.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="!bg-white/10 !border-white/20 !text-white placeholder:!text-white/40
                    focus:!border-[#007C91]"
                />
                <Button
                  type="submit"
                  loading={loading}
                  variant="primary"
                  rightIcon={<ArrowRight size={16} />}
                  className="sm:shrink-0"
                >
                  Inscrever-se
                </Button>
              </form>
            )}

            <p className="text-xs text-white/30 mt-4">
              Sem spam. Você pode cancelar a qualquer momento.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export { NewsletterSection };
