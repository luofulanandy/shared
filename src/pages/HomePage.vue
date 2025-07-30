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
import HowToStart from "@/components/HowToStart.vue";
import VipSection from "@/components/variants/VipSection.vue";
import GamesSection from "@/components/variants/GamesSection.vue";
import { gamesSection } from "../data.js";
import { UserPlus, ClipboardEdit, Gift } from "lucide-vue-next";
import imgs from "../../public/img";
import { ref } from "vue";
import { heroData, text, carnavalExperience, promotionCards } from "../data.js";
import Button from "../components/ui/button/Button.vue";
import logo from "/logo/3ss.com.png";
import LegalSections from "@/components/LegalSections.vue";
import SupportAndPromos from "@/components/SupportAndPromos.vue";
// Featured games for the highlight section
const featuredGames = [
  {
    id: "Roleta Relâmpago",
    title: "Roleta Relâmpago",
    img: imgs[0],
    image: imgs[0],
    provider: "3ss",
    rating: 5,
  },
  {
    id: "Mega 3ss",
    title: "Mega 3ss",
    img: imgs[1],
    image: imgs[1],
    provider: "3ss",
    rating: 4,
  },
  {
    id: "Caça-Níquel do Dragão",
    title: "Caça-Níquel do Dragão",
    img: imgs[2],
    image: imgs[2],
    provider: "3ss",
    rating: 4,
  },
  {
    id: "Bacará VIP",
    title: "Bacará VIP",
    img: imgs[3],
    image: imgs[3],
    provider: "3ss",
    rating: 5,
  },
];

const howToStartSteps = [
  {
    icon: UserPlus,
    title: "Passo 1. Registre-se",
    desc: "Para começar a jogar no cassino on-line 3ss, clique no botão Registrar no site.",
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
const heroText = heroData[0];
// const faqs = faq.map((item) => ({
//   question: item.title,
//   answer: item.description,
// }));
const externalLinks = [
  {
    icon: "YoutubeIcon",
    href: "https://www.youtube.com/channel/UClLcksIQsuhggEv2TU8_dnA",
    label: "Junte-se Agora",
  },
  // {
  //   href: "https://muitobomblogbr.com",
  //   label: "Jogue Junto",
  // },
  {
    icon: "RssIcon",
    href: "https://brblogonline.com",
    label: "Jogue Junto",
  },
  {
    icon: "SquareArrowOutUpRightIcon",
    href: "https://8u21.top/",
    label: "Melhores marcas de caça-níqueis 8U",
  },
  {
    icon: "ExternalLinkIcon",
    href: "https://9d39.top/",
    label: "9D O site de caça-níqueis mais confiável",
  },
];
// 經常性變更，直接批次改img alt
setTimeout(() => {
  document.querySelectorAll("img").forEach((img) => (img.alt = "3ss.com.png"));

  // const keywordOne = "Junte-se ao 3ss";
  const keywordOne = "";
  const keywordTwo = "Somente em 3ss.com e 3ss.";
  document.querySelectorAll("p").forEach((p, i) => {
    if (p.className.includes("hero-desc")) return;
    if (i % 2) {
      p.textContent = `${keywordTwo} ${p.textContent} ${keywordOne}`;
      return;
    }
    p.textContent = `${keywordOne} ${p.textContent} ${keywordTwo}`;
  });
}, 1);
// END
</script>

<template>
  <section class="py-5 text-white">
    <PromoSection :text="heroText" :textOnly="false" />
    <!-- separator -->
    <!-- <section class="bg-secondary absolute w-[100vw] h-[70px] py-2">
      <h2 class="text-center text-black align-middle pt-1">
        Entre para o time vencedor da 3ss.com!
      </h2>
    </section> -->

    <section
      id="Registrar"
      class="py-[80px] flex justify-center px-4 mt-12 text-yellow-300"
    >
      <div class="sm:w-2/3 mx-auto">
        <div class="bg-card rounded-lg shadow p-6 text-center">
          <h2 class="text-xl font-bold text-yellow-300 mb-2">
            Viva a emoção máxima nos jogos da 3ss.com!
          </h2>
          <p class="text-card-foreground text-base my-4">
            Desafios eletrizantes, adrenalina pura e momentos inesquecíveis
            esperam por você. Aqui, cada partida é uma nova oportunidade de
            vitória — para iniciantes e veteranos! Somente em 3ss.com e 3ss.
          </p>
          <a
            href="#Sobre"
            rel="nofollow noopener noreferrer"
            title="Comece agora no 3ss"
          >
            <Button variant="default"> COMECE AGORA </Button>
          </a>
        </div>
      </div>
    </section>
    <div id="Sobre" class="">
      <!-- *** 這裡動態加入不同元素跟排版 *** -->
      <SupportAndPromos sectionClass="py-8 text-white text-center" />
      <!-- <HowToStart :steps="howToStartSteps" /> -->
      <PromotionCards :cards="promotionCards" />
      <!-- <FAQ :faqs="faqs" theme="dark" class="my-12" /> -->
      <!-- <AboutList :about="about" variant="V1-3" class="my-12" /> -->
      <!-- <div class="my-12 video-container">
        <h2 class="text-center text-2xl text-yellow-300">Junte-se agora!</h2>
        <video class="w-2/3 h-full mx-auto my-4" controls>
          <source src="../../public/3ss.com.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div> -->

      <LegalSections />
      <!-- Enter Platform -->
      <div class="flex-col">
        <div class="col-12">
          <div class="flex justify-center align-items-center py-5">
            <img
              class="w-[100px] h-[100px]"
              :src="logo"
              alt="Novo logo da 3ss.com"
            />
            <div class="ms-3">
              <h2 class="text-yellow-300 text-xl mb-2">
                Entrar na Plataforma Online 3ss.com
              </h2>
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
      <!-- videos -->
      <!-- <div class="flex flex-col items-center mt-6">
        <h2>Vídeos de demonstração da 3ss.com</h2>
        <div class="flex flex-col sm:flex-row gap-2">
          <video controls preload="metadata" class="w-[500px] h-[500px]">
            <source src="/video/3ss.com-jogo.mp4" type="video/mp4" />
          </video>
          <video controls preload="metadata" class="w-[500px] h-[500px]">
            <source src="/video/3ss.com-jogo2.mp4" type="video/mp4" />
          </video>
        </div>
      </div> -->
      <!-- external links -->
      <div class="flex justify-center mt-6">
        <div class="flex-col">
          <div class="flex gap-4">
            <a
              v-for="link in externalLinks"
              :key="link.href"
              :href="link.href"
              class="flex items-center py-2 hover:text-white transition-colors text-lg font-medium "
              target="_blank"
              rel="noopener noreferrer"
            >
              <component :is="link.icon" class="w-[40px] h-[40px]" />
              <!-- {{ link.label }} -->
            </a>
          </div>
        </div>
        <br />
      </div>
    </div>
  </section>
</template>
