<script setup lang="ts">
import H2Section from "@/components/H2Section.vue";
import LegalSections from "@/components/LegalSections.vue";
import PromotionCards from "@/components/PromotionCards.vue";
import { onMounted } from "vue";
import PromoSection from "../components/PromoSection.vue";
import Button from "../components/ui/button/Button.vue";
import Iframe from "../components/Iframe.vue";
import { useRouteBasedText } from "../composables/useRouteBasedText.js";

// Use route-based text
const heroText = useRouteBasedText().h1;
const h2Text = useRouteBasedText().h2;
const promotionCards = useRouteBasedText().promoCards;
onMounted(() => {});
</script>

<template>
  <section class="py-5 text-white">
    <PromoSection :text="heroText" :textOnly="false" />
    <Iframe 
      src="https://www.73r.co/"
      title="73r.co Gaming Platform"
      :showMask="true"
      maskHeight="100px"
    />
    <section
      id="Registrar"
      class="py-8 flex justify-center px-4 text-yellow-300"
    >
      <div class="sm:w-2/3 mx-auto">
        <Card class="text-center">
          <CardHeader>
            <CardTitle class="mb-2">
              {{ h2Text[0].title }}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p class="text-card-foreground text-base my-4">
              {{ h2Text[0].desc }}
            </p>
            <a
              href="#Sobre"
              rel="nofollow noopener noreferrer"
              title="Comece agora no 68s"
            >
              <Button variant="default"> COMECE AGORA </Button>
            </a>
          </CardContent>
        </Card>
      </div>
    </section>
    <div id="Sobre" class="">
      <!-- 這裡動態加入不同元素跟排版 -->
      <H2Section :h2Section="h2Text[1]" />
      <PromotionCards :cards="promotionCards" />
      <H2Section :h2Section="h2Text[2]" />
      <!-- <HowToStart :steps="howToStartSteps" /> -->
      <!-- <FAQ :faqs="faqs" theme="dark" class="my-12" /> -->
      <!-- <AboutList :about="about" variant="V1-3" class="my-12" /> -->

      <LegalSections />
      <!-- Enter Platform -->
      <div class="flex-col">
        <div class="col-12">
          <div class="flex justify-center align-items-center py-5">
            <img
              class="w-[100px] h-[100px]"
              src="/logo/68s.png"
              alt="Novo logo da 68s"
            />
            <div class="ms-3">
              <h2 class="text-yellow-300 text-xl mb-2">
                Entrar na Plataforma Online 68s
              </h2>
              <div
                class="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4"
              >
                <Button
                  variant="default"
                  class="hover:scale-110 transition w-1/2"
                >
                  Acessar Conta
                </Button>
                <Button
                  variant="default"
                  class="hover:scale-110 transition w-1/2"
                >
                  Criar Conta
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- videos -->
      <!-- <div class="my-12 video-container">
        <h2 class="text-center text-2xl text-yellow-300">Junte-se agora!</h2>
        <video class="w-2/3 h-full mx-auto my-4" controls>
          <source src="../../public/video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div> -->
    </div>
  </section>
</template>
