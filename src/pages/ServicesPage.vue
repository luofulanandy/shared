<template>
  <section class="">
    <div class="flex flex-col justify-center items-center">
      <h2 class="text-2xl font-bold">
        Jogue com segurança no cassino online 8rf.com
      </h2>
      <img
        src=""
        alt=""
        class="w-[300px] h-[300px] object-cover"
      />
    </div>
    <CardList :listData="data.listData" />
  </section>
</template>

<script setup lang="ts">
import CardList from "@/components/list/CardList.vue";

const data = {
  listData: [
    {
      icon: "Gamepad2",
      bg: "bg-primary",
      title: "Biblioteca de Jogos",
      description: `Explore uma vasta seleção de jogos dos mais variados estilos e categorias. Nossa plataforma oferece títulos clássicos, lançamentos recentes e experiências exclusivas para todos os gostos. Com atualizações frequentes, você sempre encontrará novidades para se divertir e desafiar suas habilidades.`,
      list: [
        "Jogos de slots, cartas e esportes",
        "Lançamentos semanais",
        "Jogos exclusivos da plataforma",
        "Filtros por categoria e popularidade",
        "Demonstrações gratuitas disponíveis",
      ],
      button: "Ver Todos os Jogos",
      buttonClass: "font-semibold py-2 px-4 rounded-md mt-4",
      cardClass:
        "bg-primary rounded-lg shadow-md px-6 py-5 text-left flex flex-col items-center text-left",
      titleClass: "text-3xl font-semibold text-white mt-2",
      contentClass: "text-white text-base leading-relaxed w-full text-left",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "CreditCard",
      bg: "bg-white",
      title: "Soluções de Pagamento",
      description: `Oferecemos métodos de pagamento rápidos, seguros e variados para facilitar suas transações. Escolha entre cartões de crédito, transferências bancárias, carteiras digitais e opções locais. Nossa equipe garante a proteção dos seus dados e a agilidade no processamento de depósitos e saques.`,
      list: [
        "Cartões de crédito e débito",
        "Transferências bancárias",
        "Carteiras digitais (e-wallets)",
        "Pagamentos instantâneos (Pix)",
        "Saques rápidos e seguros",
      ],
      button: "Saiba Mais Sobre Pagamentos",
      buttonClass: "font-semibold py-2 px-4 rounded-md mt-4",
      cardClass:
        "bg-white rounded-lg shadow-lg px-8 py-6 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-primary",
      contentClass: "text-gray-900 text-base leading-relaxed w-full",
      listClass: "list-disc ml-6 mt-4 text-left text-gray-900",
    },
    {
      icon: "Headphones",
      bg: "bg-primary",
      title: "Suporte ao Cliente",
      description: `Conte com um atendimento dedicado para resolver dúvidas, problemas técnicos ou receber orientações sobre o uso da plataforma. Nossa equipe está disponível em múltiplos canais e pronta para garantir sua melhor experiência, com respostas rápidas e personalizadas.`,
      list: [
        "Chat ao vivo 24/7",
        "Atendimento por e-mail",
        "Central de ajuda online",
        "FAQ detalhado",
        "Equipe treinada e cordial",
      ],
      button: "Falar com o Suporte",
      buttonClass: "font-semibold py-2 px-6 rounded-md mt-6",
      cardClass:
        "bg-primary rounded-xl shadow-md px-8 py-8 flex flex-col items-center text-left",
      titleClass: "text-2xl font-bold text-white",
      contentClass: "text-white text-base leading-relaxed w-full",
      listClass: "list-disc ml-6 mt-4 text-left text-white",
    },
    {
      icon: "CalendarCheck",
      bg: "bg-white",
      title: "Eventos e Comunidade",
      description: `Participe de eventos exclusivos, torneios e promoções especiais. Nossa comunidade é ativa e engajada, proporcionando oportunidades para interação, aprendizado e diversão coletiva. Fique atento ao calendário e não perca nenhuma novidade!`,
      features: [
        {
          title: "Torneios Semanais",
          desc: "Compita com outros jogadores e conquiste prêmios.",
        },
        {
          title: "Promoções Especiais",
          desc: "Aproveite bônus e ofertas limitadas.",
        },
        {
          title: "Ranking de Jogadores",
          desc: "Veja sua posição e desafie-se a subir no ranking.",
        },
        {
          title: "Fórum da Comunidade",
          desc: "Compartilhe dicas e experiências com outros membros.",
        },
      ],
      button: "Ver Próximos Eventos",
      buttonClass: "font-bold py-3 px-8 rounded-lg mt-8",
      cardClass:
        "bg-white rounded-2xl shadow-xl px-10 py-10 flex flex-col items-center text-left",
      titleClass: "text-3xl font-extrabold text-primary",
      contentClass: "text-gray-900 text-lg leading-relaxed w-full",
      featuresClass: "grid grid-cols-1 md:grid-cols-2 gap-6 mt-6",
      featureBoxClass: "bg-primary bg-opacity-10 rounded-lg p-4",
      featureTitleClass: "font-bold text-xl mb-2",
      featureDescClass: "",
    },
  ],
};
</script>
