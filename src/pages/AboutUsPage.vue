<template>
  <div>
    <!-- Hero Section -->
    <section class="casino-gradient text-center py-12">
      <div class="container mx-auto px-4">
        <h1 class="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">Sobre o j1 Casino</h1>
        <p class="text-lg md:text-2xl font-medium max-w-2xl mx-auto mb-6 opacity-90">Mais que um cassino, uma experiência confiável e emocionante.</p>
      </div>
    </section>

    <!-- Mission Section -->
    <!-- Features Section -->
    <section class="py-12 bg-white">
      <div class="container mx-auto px-4 grid md:grid-cols-3 gap-10">
        <!-- Security -->
        <div class="flex flex-col items-center text-center">
          <ShieldCheck class="w-20 h-20 mb-4 text-yellow-500 drop-shadow-lg" />
          <h3 class="text-xl font-semibold mb-2">Segurança e Confiabilidade</h3>
          <p>Todas as transações são protegidas por criptografia avançada e seguimos protocolos internacionais de segurança digital, como SSL e verificação em duas etapas. Somos licenciados e auditados por órgãos competentes, garantindo um ambiente confiável para jogar.</p>
        </div>
        <!-- Rewards -->
        <div class="flex flex-col items-center text-center">
          <Trophy class="w-20 h-20 mb-4 text-yellow-500 drop-shadow-lg" />
          <h3 class="text-xl font-semibold mb-2">Bônus e Promoções</h3>
          <p>Valorizamos nossa comunidade com bônus de boas-vindas, promoções diárias, cashback, sorteios semanais e o exclusivo Programa VIP j1. Nossos eventos são transparentes e acessíveis para todos os níveis de jogadores.</p>
        </div>
        <!-- Support -->
        <div class="flex flex-col items-center text-center">
          <Headphones class="w-20 h-20 mb-4 text-yellow-500 drop-shadow-lg" />
          <h3 class="text-xl font-semibold mb-2">Atendimento 24h</h3>
          <p>Oferecemos suporte em tempo real, 24 horas por dia, via chat ao vivo, e-mail e redes sociais. Nossa equipe é treinada para resolver dúvidas com agilidade e cordialidade, garantindo sua tranquilidade para aproveitar o cassino.</p>
        </div>
      </div>
    </section>

    <!-- Responsible Gaming Section -->
    <section class="py-12" style="background: hsl(var(--primary));">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold mb-4">Nossa Missão</h2>
        <p class="max-w-2xl mx-auto text-lg">No j1 Casino, nossa missão é proporcionar uma experiência de entretenimento online segura, envolvente e de alta qualidade. Trabalhamos com paixão para oferecer aos nossos jogadores momentos inesquecíveis, tecnologia de ponta e suporte dedicado. O jogo responsável é a base da diversão duradoura, por isso seguimos padrões rigorosos de conformidade e proteção ao usuário.</p>
      </div>
    </section>

    <!-- Additional Section -->
    <section class="py-12 bg-white">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold mb-4">Por que escolher o j1 Casino?</h2>
        <p class="max-w-2xl mx-auto text-lg mb-6">Descubra os diferenciais que tornam o j1 Casino a melhor escolha para sua diversão online. Segurança, transparência, promoções exclusivas e suporte dedicado fazem parte da nossa essência.</p>
        <!-- Add more content or features here as needed -->
      </div>
    </section>
  </div>
</template>

<script setup>
import { ShieldCheck, Trophy, Headphones } from 'lucide-vue-next';
</script>

<style scoped>
section, h1, h2, h3, p, span, div {
  color: #111 !important;
}
</style> 