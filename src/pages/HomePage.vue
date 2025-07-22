<script setup lang="ts">
import PromoSection from "../components/PromoSection.vue";
import Hero from "@/components/Hero.vue";
import GameCard from "@/components/GameCard.vue";
import GameList from "@/components/GameList.vue";
import PromotionalBanner from "@/components/PromotionalBanner.vue";
import Footer from "@/components/Footer.vue";
import FeaturedGamesDescription from "@/components/FeaturedGamesDescription.vue";
import PromotionCards from "@/components/PromotionCards.vue";
import TermsAndConditions from "@/components/TermsAndConditions.vue";
import ImgCard from "@/components/ImgCard.vue";
import J1SportsFeatures from "@/components/J1SportsFeatures.vue";
import HowToStart from "@/components/HowToStart.vue";
import VipSection from "@/components/variants/VipSection.vue";
import { UserPlus, ClipboardEdit, Gift } from "lucide-vue-next";
import imgs from "@/assets/img";
import { ref } from "vue";
import { cardData, text, carnavalExperience } from "../../data";
import Button from "../components/ui/button/Button.vue";
import logo from "../../public/img/J1.com.png";
// Featured games for the highlight section
const featuredGames = [
  {
    id: "Roleta Relâmpago",
    title: "Roleta Relâmpago",
    img: imgs[0],
    image: imgs[0],
    provider: "J1",
    rating: 5,
  },
  {
    id: "Mega 777",
    title: "Mega 777",
    img: imgs[1],
    image: imgs[1],
    provider: "J1",
    rating: 4,
  },
  {
    id: "Caça-Níquel do Dragão",
    title: "Caça-Níquel do Dragão",
    img: imgs[2],
    image: imgs[2],
    provider: "J1",
    rating: 4,
  },
  {
    id: "Bacará VIP",
    title: "Bacará VIP",
    img: imgs[3],
    image: imgs[3],
    provider: "J1",
    rating: 5,
  },
];

const howToStartSteps = [
  {
    icon: UserPlus,
    title: "Passo 1. Registre-se",
    desc: "Para começar a jogar no cassino on-line J1, clique no botão Registrar no site.",
  },
  {
    icon: ClipboardEdit,
    title: "Passo 2. Preencha seus dados",
    desc: "Preencha todas as informações necessárias e passe para a próxima etapa!",
  },
  {
    icon: Gift,
    title: "Passo 3. Solicite seu prêmio",
    desc: "Depois de completar o seu registro, você pode solicitar o seu bônus de boas-vindas para novos membros e começar a jogar!",
  },
];
// Service features for the three-column section
const serviceFeatures = [
  {
    icon: "GiftIcon",
    title: "Bônus Diários",
    desc: "Ganhe recompensas todos os dias ao jogar!",
  },
  {
    icon: "LockClosedIcon",
    title: "Segurança Garantida",
    desc: "Proteção total para seus dados e transações.",
  },
  {
    icon: "BoltIcon",
    title: "Pagamentos Rápidos",
    desc: "Saques e depósitos instantâneos.",
  },
];

const randomizer = true ? true : false;
const alignmentClass = randomizer ? "text-center" : "text-left";
const promoText = cardData[0];
// const faqs = faq.map((item) => ({
//   question: item.title,
//   answer: item.description,
// }));
const externalLinks = [
  {
    href: "https://www.youtube.com/channel/UClLcksIQsuhggEv2TU8_dnA",
    label: "Junte-se Agora",
  },
  {
    href: "https://www.instagram.com/luofulan1111/",
    label: "Jogue Junto",
  },
  {
    href: "https://8u21.top/",
    label: "Melhores marcas de caça-níqueis 8U",
  },
  {
    href: "https://9d39.top/",
    label: "9D O site de caça-níqueis mais confiável",
  },
];
// 經常性變更，直接批次改img alt
setTimeout(() => {
  document.querySelectorAll("img").forEach((img) => (img.alt = "J1.com.png"));

  const keywordOne = "Junte-se ao J1";
  const keywordTwo = "Somente em J1.com e J1";
  document.querySelectorAll("p").forEach((p, i) => {
    if (p.className.includes("hero-desc")) return;
    if (i % 2) {
      p.textContent = `${keywordTwo}. ${p.textContent} ${keywordOne}`;
      return;
    }
    p.textContent = `${keywordOne}. ${p.textContent} ${keywordTwo}`;
  });
}, 1);
const ldJson = JSON.parse(document.getElementById("j1-ldjson").textContent);
// END
</script>

<template>
  <section class="py-5 text-white">
    <PromoSection :text="promoText" />
    <!-- separator -->
    <section class="bg-secondary absolute w-[100vw] h-[70px] py-2">
      <h2 class="text-center text-black align-middle pt-1">
        Entre para o time vencedor da J1.com!
      </h2>
    </section>

    <section
      id="Registrar"
      class="py-[80px] flex justify-center px-4 mt-12 text-yellow-300"
    >
      <div class="w-2/3 mx-auto">
        <div class="bg-card rounded-lg shadow p-6 text-center">
          <h3 class="text-xl font-bold text-primary mb-2">
            Viva a emoção máxima nos jogos da J1.com!
          </h3>
          <p class="text-card-foreground text-base">
            Desafios eletrizantes, adrenalina pura e momentos inesquecíveis
            esperam por você. Aqui, cada partida é uma nova oportunidade de
            vitória — para iniciantes e veteranos! Somente em J1.com e J1.
          </p>
        </div>
      </div>
    </section>
    <section class="bg-secondary py-2 text-center h-[70px] w-[100vw]">
      <a
        href="#Sobre"
        rel="nofollow noopener noreferrer"
        title="Comece agora no J1"
      >
        <Button variant="default"> COMECE AGORA </Button>
      </a>
    </section>
    <div class="px-[15vw]">
      <!-- *** 這裡動態不同元素跟排版 *** -->
      <!-- <HowToStart :steps="howToStartSteps" /> -->
      <!-- <PromotionCards /> -->
      <VipSection />
      <section class="w-full max-w-2xl mx-auto my-12">
        <div class="bg-card rounded-lg shadow p-8 text-center">
          <h2 class="text-2xl font-bold text-primary mb-4">{{ carnavalExperience.title }}</h2>
          <p class="text-card-foreground text-lg">{{ carnavalExperience.desc }}</p>
        </div>
      </section>
      <!-- <TermsAndConditions /> -->
      <!-- <FAQ :faqs="faqs" theme="dark" class="my-12" /> -->
      <!-- <AboutList :about="about" variant="V1-3" class="my-12" /> -->
      <!-- <div class="my-12 video-container">
        <h2 class="text-center text-2xl text-yellow-300">Junte-se agora!</h2>
        <video class="w-2/3 h-full mx-auto my-4" controls>
          <source src="../../public/J1.com.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div> -->

      <div class="row flex justify-center">
        <div class="my-2 flex flex-col sm:flex-row items-center">
          <a
            href=""
            class="text-yellow-300 text-decoration-none hover:text-white me-3"
            >Regras de Privacidade</a
          >
          <a
            href=""
            class="text-yellow-300 text-decoration-none hover:text-white"
            >Regras e Condições</a
          >
        </div>
      </div>

      <section id="politica-privacidade" class="py-5" :class="alignmentClass">
        <h2 class="text-2xl text-yellow-300">Regras de Privacidade</h2>
        <p>
          Sua privacidade é prioridade na J1. Seus dados pessoais são mantidos
          em total sigilo e utilizados apenas para aprimorar nossos serviços,
          proporcionando uma experiência ainda melhor para você. Sua privacidade
          é prioridade na J1.com. Seus dados pessoais são mantidos em total
          sigilo e utilizados apenas para aprimorar nossos serviços,
          proporcionando uma experiência ainda melhor para você.
        </p>
      </section>
      <section id="termos-condicoes" class="py-5" :class="alignmentClass">
        <h2 class="text-2xl text-yellow-300">Regras e Condições</h2>
        <p>
          Ao acessar a J1.com, você aceita todas as regras e políticas da
          plataforma. Leia atentamente as condições para garantir o uso correto
          dos nossos serviços. O descumprimento pode acarretar restrições ou
          bloqueio da conta.
        </p>
      </section>
      <!-- Enter Platform -->
      <div class="flex-col">
        <div class="col-12">
          <div class="flex justify-center align-items-center py-5">
            <img
              class="w-[100px] h-[100px]"
              :src="logo"
              alt="Novo logo da J1.com"
            />
            <div class="ms-3">
              <h4 class="text-yellow-300 text-xl mb-2">Entrar na Plataforma</h4>
              <div
                class="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4"
              >
                <Button variant="default" class="hover:scale-110 transition">
                  Acessar Conta
                </Button>
                <Button variant="default" class="hover:scale-110 transition">
                  Criar Conta
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- external links -->
      <div class="flex justify-center mt-6">
        <div class="flex-col">
          <div class="flex-col">
            <a
              v-for="link in externalLinks"
              :key="link.href"
              :href="link.href"
              class="flex items-center py-2 hover:text-white transition-colors text-lg font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ link.label }}
            </a>
          </div>
        </div>
        <br />
      </div>
      <div>
        <footer class="flex justify-center text-center">
          <div>
            <img
              src="/img/J1.com.png"
              alt="Logo J1.com no rodapé"
              width="100px"
              height="100px"
              class="mx-auto my-2"
            />
            <div>{{ ldJson.name }}</div>
            <small
              >Rua Haddock Lobo, 595 – Cerqueira César, CEP 01414-001, São Paulo
              - SP, Brasil</small
            ><br />
            <small>© 2025 J1.com — Todos os direitos reservados.</small>
          </div>
        </footer>
      </div>
      <!-- keywords -->
    </div>
  </section>
</template>
