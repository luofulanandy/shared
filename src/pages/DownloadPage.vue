<template>
  <div class="page-wrap mx-auto px-4 py-4 max-w-screen-md text-center">
    <PromoSection :text="heroText" :textOnly="true" />
    <div class="space-y-6">
      <Card
        v-for="({ emoji, title, desc, numOfStars, rating }, index) in data.list"
        :key="title"
        class="shadow-md px-6 py-5 mb-6"
      >
        <CardHeader>
          <div class="flex items-start gap-4">
            <div class="flex flex-col text-left">
              <CardTitle class="py-4"> {{ emoji }} {{ title }}</CardTitle>
              <p>{{ desc }}</p>
              <div class="flex">
                <svg
                  v-for="star in numOfStars"
                  :key="star"
                  class="w-5 h-5 text-yellow-300"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fill-rule="evenodd"
                    d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
                <div class="px-2">
                  {{ rating }}
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Button
            class="mt-4 self-start bg-primary text-white font-semibold py-2 px-4 rounded-md hover:bg-primary-700 transition"
          >
            Saiba Mais
          </Button>
        </CardContent>
      </Card>
    </div>

    <h2 class="heading-2 text-center p-4">Guia de Instalação dos Jogos</h2>
    <!-- APK -->
    <h3 class="text-xl font-semibold text-white mb-5 flex items-center">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        class="w-7 h-7 text-white mr-2"
      >
        <path
          d="M18.596 2.501S16.83 1 12.003 1C7.175 1 5.408 2.501 5.408 2.501L3 4.909V16.5h18V4.909L18.596 2.501zM7.5 10.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm9 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM5 18.5c0 .828.672 1.5 1.5 1.5h11c.828 0 1.5-.672 1.5-1.5V17H5v1.5z"
        ></path>
      </svg>
      Instalação no Android
    </h3>

    <div class="space-y-6">
      <Card
        v-for="({ title, desc, emoji }, index) in data.cards"
        :key="title"
        class="bg-card rounded-lg shadow-md px-6 py-5"
      >
        <CardTitle class="text-left py-2">
          {{ title }}
        </CardTitle>

        <div class="flex items-start gap-4">
          <!-- Content: Takes remaining space -->
          <div class="flex flex-col text-left">
            <div class="">
              <p>{{ emoji + " " + desc }}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>

    <div>
      <div v-for="(section, index) in iosSections" :key="index">
        <h3
          class="mt-4 text-xl font-semibold text-white mb-5 flex items-center"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="w-7 h-7 text-white mr-2"
          >
            <path
              d="M18.596 2.501S16.83 1 12.003 1C7.175 1 5.408 2.501 5.408 2.501L3 4.909V16.5h18V4.909L18.596 2.501zM7.5 10.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm9 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM5 18.5c0 .828.672 1.5 1.5 1.5h11c.828 0 1.5-.672 1.5-1.5V17H5v1.5z"
            ></path>
          </svg>
          <font style="vertical-align: inherit">
            <font style="vertical-align: inherit">
              {{ section.title }}
            </font>
          </font>
        </h3>
        <div class="p-4 sm:p-6 bg-primaryrounded-lg shadow-md">
          <div class="flex items-start space-x-3">
            <div class="flex-shrink-0 pt-1" v-html="section.iconSvg"></div>
            <p class="leading-relaxed" v-html="section.description"></p>
          </div>
        </div>

        <a
          :href="section.downloadLink"
          target="_blank"
          rel="nofollow"
          class="m-8 inline-flex items-center justify-center font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-150 bg-[#4B5563] text-white hover:bg-[#374151] focus:ring-[#4B5563] py-2.5 px-6 sm:py-3 sm:px-8 text-base sm:text-lg"
        >
          <div style="vertical-align: inherit">
            <div style="vertical-align: inherit">
              {{ section.downloadText }}
            </div>
          </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 20 20"
            class="w-5 h-5 ml-2"
          >
            <path
              fill-rule="evenodd"
              d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
              clip-rule="evenodd"
            ></path>
          </svg>
        </a>

        <section
          class="mb-4 bg-primaryrounded-lg shadow-md overflow-hidden p-4 sm:p-6"
        >
          <div class="flex items-start mb-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="w-6 h-6 text-primary mr-3 flex-shrink-0"
            >
              <path
                fill-rule="evenodd"
                d="M12.586 2.586a2 2 0 00-2.828 0L6.343 5.025A2 2 0 005.025 6.343L2.586 9.757a2 2 0 000 2.828l2.439 3.414a2 2 0 001.318 1.318l3.414 2.439a2 2 0 002.828 0l3.414-2.439a2 2 0 001.318-1.318l2.439-3.414a2 2 0 000-2.828L18.975 6.343a2 2 0 00-1.318-1.318L14.243 2.586zM12 13.364l4.95-4.95a1 1 0 111.414 1.414l-5.657 5.657a1 1 0 01-1.414 0L7.343 9.828a1 1 0 011.414-1.414L12 11.536V13.364z"
                clip-rule="evenodd"
              ></path>
            </svg>
            <p class="text-sm leading-relaxed" v-html="section.safetyText"></p>
          </div>

          <div class="space-y-2">
            <div class="flex justify-between items-center">
              <p class="text-sm">Versão Atual:</p>
              <p class="text-sm font-medium">
                {{ section.version }}
              </p>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-sm">Atualizado em:</p>
              <p class="text-sm font-medium">
                {{ section.updatedOn }}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import Card from "@/components/ui/card/Card.vue";
import Button from "@/components/ui/button/Button.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardDescription from "@/components/ui/card/CardDescription.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import { addKeywords } from "@/utils/global";
import PromoSection from "@/components/PromoSection.vue";
import { useRouteBasedText } from "@/composables/useRouteBasedText.js";
// Use route-based text
const heroText = useRouteBasedText().h1;

const data = reactive({
  list: [
    {
      emoji: "📱",
      title: "Baixe o App 36t.com",
      desc: "Tenha acesso rápido e seguro aos melhores jogos, promoções e novidades diretamente no seu celular. Com o aplicativo 36t.com instalado, você pode acessar a plataforma a qualquer momento, sem precisar abrir o navegador ou digitar o endereço do site. O app foi desenvolvido para oferecer uma experiência otimizada, com navegação fluida, carregamento rápido e interface intuitiva, facilitando o acesso a todos os recursos. Além disso, você recebe notificações em tempo real sobre promoções exclusivas, novos jogos e atualizações importantes, garantindo que nunca perca nenhuma oportunidade. O aplicativo é leve, ocupa pouco espaço no seu dispositivo e é compatível com a maioria dos smartphones modernos. Ao baixar o app, você também conta com um ambiente seguro, onde seus dados e transações são protegidos por tecnologia de ponta. Aproveite a praticidade de ter o 36t.com sempre à mão e jogue onde e quando quiser, com total comodidade e segurança.",
    },
    {
      emoji: "⚡",
      title: "Instalação Fácil e Rápida",
      desc: "Siga o passo a passo para instalar o aplicativo 36t.com no seu dispositivo Android ou iOS e comece a jogar em minutos. O processo de instalação foi pensado para ser simples e acessível, mesmo para quem não tem muita experiência com tecnologia. Basta permitir a instalação de apps de fontes desconhecidas, baixar o arquivo APK diretamente do nosso site e seguir as instruções exibidas na tela. Em poucos minutos, o app estará pronto para uso, sem complicações ou etapas desnecessárias. Para usuários de iOS, o procedimento é igualmente prático, com orientações claras para garantir que tudo funcione perfeitamente. Caso surja qualquer dúvida durante a instalação, nossa equipe de suporte está disponível para ajudar em tempo real. Assim, você pode aproveitar todos os benefícios do 36t.com sem perder tempo, com a garantia de um processo seguro e eficiente do início ao fim.",
    },
    {
      emoji: "🔒",
      title: "Segurança Garantida",
      desc: "Nosso aplicativo é verificado e seguro, garantindo proteção total dos seus dados e transações. Utilizamos as melhores práticas de segurança digital, incluindo criptografia avançada e autenticação em múltiplos níveis, para que você possa jogar e realizar operações financeiras com tranquilidade. O app 36t.com passa por auditorias regulares e atualizações constantes para corrigir possíveis vulnerabilidades e manter a integridade do sistema. Além disso, todas as informações pessoais e bancárias fornecidas pelos usuários são tratadas com confidencialidade e nunca são compartilhadas com terceiros sem autorização. Ao escolher o 36t.com, você tem a certeza de estar em um ambiente confiável, onde a sua privacidade e segurança são prioridades absolutas. Em caso de qualquer atividade suspeita, nossa equipe de suporte está pronta para agir rapidamente e garantir a proteção da sua conta.",
    },
    {
      emoji: "🕑",
      title: "Suporte 24h",
      desc: "Conte com uma equipe de suporte dedicada para tirar dúvidas e resolver qualquer problema a qualquer hora. Nosso atendimento funciona 24 horas por dia, 7 dias por semana, para garantir que você nunca fique sem assistência. Seja para esclarecer questões sobre instalação, solucionar dificuldades técnicas ou obter informações sobre promoções e jogos, nossos especialistas estão sempre prontos para ajudar. O suporte pode ser acessado diretamente pelo aplicativo, por chat ao vivo, e-mail ou telefone, oferecendo múltiplos canais para sua comodidade. Valorizamos a satisfação dos nossos usuários e buscamos sempre oferecer um atendimento rápido, eficiente e cordial. Não importa o horário ou o tipo de dúvida, você pode contar com o 36t.com para receber o suporte necessário e aproveitar ao máximo sua experiência na plataforma.",
    },
  ],
  // explain how to install the app, with emoji used different from above
  cards: [
    {
      emoji: "🛠️",
      title: "Permitir Instalação de Apps",
      desc: "Acesse as configurações do seu dispositivo móvel e procure pela seção de segurança ou privacidade. Dentro dessa seção, localize a opção chamada 'Fontes desconhecidas' ou 'Instalar apps desconhecidos'. Ative essa opção para permitir que aplicativos que não são provenientes da loja oficial possam ser instalados em seu aparelho. Esse passo é fundamental para que você consiga instalar o aplicativo 36t.com, pois ele é distribuído diretamente pelo nosso site para garantir sempre a versão mais atualizada e segura. Ao ativar essa permissão, você está apenas autorizando a instalação do arquivo APK que será baixado em seguida. Caso o seu dispositivo solicite, selecione o navegador ou o gerenciador de arquivos que você usará para abrir o APK e conceda a permissão apenas para esse aplicativo. Lembre-se de que, após a instalação do 36t.com, você pode retornar às configurações e desativar novamente essa opção para manter o máximo de segurança em seu dispositivo. Esse procedimento é seguro e amplamente utilizado para instalação de aplicativos confiáveis fora da loja oficial.",
    },
    {
      emoji: "📥",
      title: "Baixar o APK",
      desc: "Após permitir a instalação de aplicativos de fontes desconhecidas, clique no botão de download disponível nesta página para iniciar o download do arquivo APK do app 36t.com. Aguarde até que o download seja concluído completamente antes de tentar abrir o arquivo. É importante garantir que sua conexão de internet esteja estável durante esse processo para evitar corrompimento do arquivo. O arquivo APK geralmente será salvo na pasta de downloads do seu dispositivo, mas você pode escolher outro local se preferir. Se o navegador solicitar permissão para baixar arquivos, confirme e prossiga. Em alguns casos, pode aparecer um aviso de segurança informando que o tipo de arquivo pode ser potencialmente perigoso; isso é um alerta padrão para qualquer APK, mas pode ficar tranquilo, pois o app 36t.com é seguro e verificado. Certifique-se de não interromper o download e, se possível, utilize uma rede Wi-Fi para maior velocidade e estabilidade. Após o término do download, você estará pronto para iniciar a instalação do aplicativo.",
    },
    {
      emoji: "⚙️",
      title: "Instalar o Aplicativo",
      desc: "Com o arquivo APK já baixado em seu dispositivo, acesse a pasta de downloads ou o local onde o arquivo foi salvo. Toque sobre o arquivo APK do 36t.com para iniciar o processo de instalação. O sistema pode exibir uma tela solicitando confirmação para instalar o aplicativo; basta aceitar e seguir as instruções apresentadas. Durante a instalação, pode aparecer um aviso de segurança informando sobre riscos de instalar apps de fontes desconhecidas, mas como você já permitiu essa opção e está instalando um app confiável, pode prosseguir sem preocupações. O processo de instalação pode levar alguns instantes, dependendo do desempenho do seu aparelho. Assim que a instalação for concluída, você verá a opção para abrir o aplicativo imediatamente ou encontrá-lo na lista de apps instalados em seu dispositivo. Caso encontre qualquer dificuldade, verifique se a permissão para instalar apps de fontes desconhecidas ainda está ativa e tente novamente.",
    },
    {
      emoji: "✅",
      title: "Pronto para Jogar!",
      desc: "Após a instalação ser concluída com sucesso, localize o ícone do app 36t.com na tela inicial ou na gaveta de aplicativos do seu dispositivo e toque para abrir. Ao iniciar o aplicativo pela primeira vez, você será recebido com uma tela de boas-vindas onde poderá fazer login com sua conta existente ou criar um novo cadastro rapidamente, caso ainda não tenha uma conta. Aproveite para explorar todas as funcionalidades, jogos e promoções exclusivas disponíveis no app. Se surgir qualquer dúvida durante o uso, lembre-se de que nossa equipe de suporte está disponível 24 horas por dia para ajudar você a resolver qualquer questão. Mantenha o aplicativo sempre atualizado para garantir acesso às últimas novidades e melhorias de segurança. Agora é só se divertir, jogar com responsabilidade e aproveitar ao máximo a experiência 36t.com no seu celular!",
    },
  ],
});
const iosSections = [
  {
    title: "Instalação no iOS (iOS)",
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-8 h-8 text-white">
      <path d="M12 2.052L22.536 6.276C22.846 6.413 23.041 6.715 23.031 7.037C22.856 12.075 20.328 16.628 16.124 19.315L12 21.999L7.876 19.315C3.672 16.628 1.144 12.075 0.969 7.037C0.959 6.715 1.154 6.413 1.464 6.276L12 2.052ZM12 4.235L3.004 7.723C3.068 11.71 4.917 15.48 8.441 17.764L12 19.878L15.559 17.764C19.083 15.48 20.932 11.71 20.996 7.723L12 4.235ZM12 7C13.6569 7 15 8.34315 15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7ZM12 9C11.4477 9 11 9.44772 11 10C11 10.5523 11.4477 11 12 11C12.5523 11 13 10.5523 13 10C13 9.44772 12.5523 9 12 9ZM17.0005 17C16.8687 16.1951 16.2465 15.5106 15.2835 15.1542C14.3467 14.8071 13.1995 14.5 12.0005 14.5C10.8015 14.5 9.65431 14.8071 8.71753 15.1542C7.75454 15.5106 7.13232 16.1951 7.00049 17H17.0005Z" />
    </svg>`,
    description: `
      Se o nosso aplicativo iOS for distribuído fora da App Store (como um app empresarial): Vá em
      <strong class="font-medium">Ajustes &gt; Geral &gt; VPN e Gerenciamento de Dispositivo</strong> (ou
      <strong class="font-medium">Perfis e Gerenciamento de Dispositivo</strong>). Toque no nome do desenvolvedor em "App Empresarial" e depois toque em
      <strong class="font-medium">"Confiar"</strong>.
      <br /><br />
      <span class="text-sm ">
      Se o app 36t.com estiver disponível na App Store, basta procurar por "36t" e instalar diretamente por lá.
      </span>`,
    downloadLink: "",
    downloadText: "Baixe o App 36t.com Agora",
    safetyText: `Aplicativo oficial e genuíno, verificado para sua segurança. Baixe com confiança.`,
    version: "V2.3.5",
    updatedOn: "2024-03-15",
    fileSize: "Approx. 45 MB",
    supportLink: "",
  },
];
addKeywords();
</script>

<style scoped></style>
