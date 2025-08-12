<template>
  <div :class="containerClass || ''">
    <h2 v-if="sectionTitle" class="text-2xl font-bold mb-8">
      {{ sectionTitle }}
    </h2>
    <div
      class="container mx-auto px-4 py-8 sm:py-12 max-w-screen-md text-center"
    >
      <div class="space-y-6">
        <Card
          v-for="(card, index) in listData"
          :key="card.title"
          :class="card.cardClass"
        >
          <i
            v-if="typeof card.icon === 'string' && card.icon.includes('fa-')"
            class="my-6 mx-auto"
            :class="[
              'text-6xl fa-solid',
              card.bg === 'bg-white' ? 'text-primary' : 'text-white',
              card.icon,
            ]"
            aria-hidden="true"
          />
          <!-- TODO remove -->
          <component
            v-else
            :is="card.icon"
            class="mb-6 mx-auto"
            :class="[
              index === 2 ? 'w-28 h-28 text-primary' : 'w-20 h-20',
              card.bg === 'bg-white' ? 'text-primary' : 'text-white',
            ]"
            aria-hidden="true"
          />
          <CardHeader class="mb-3 w-full text-center">
            <CardTitle :class="card.titleClass">{{ card.title }}</CardTitle>
          </CardHeader>
          <CardContent :class="card.contentClass">
            <p v-if="card.description">{{ card.description }}</p>
            <ul v-if="card.list" :class="card.listClass">
              <li v-for="item in card.list" :key="item">{{ item }}</li>
            </ul>
            <div v-if="card.listTitle" :class="card.listTitleClass">
              {{ card.listTitle }}
            </div>
            <ol
              v-if="
                card.list &&
                card.listClass &&
                card.listClass.includes('decimal')
              "
              :class="card.listClass"
            >
              <li v-for="item in card.list" :key="item">{{ item }}</li>
            </ol>
            <div v-if="card.features" :class="card.featuresClass">
              <div
                v-for="feature in card.features"
                :key="feature.title"
                :class="card.featureBoxClass"
              >
                <h4 :class="card.featureTitleClass">{{ feature.title }}</h4>
                <p :class="card.featureDescClass">{{ feature.desc }}</p>
              </div>
            </div>
          </CardContent>
          <!-- <Button
            v-if="card.button"
            :class="[
              card.buttonClass,
              index % 2 === 0
                ? 'bg-white text-primary'
                : 'bg-primary text-white',
            ]"
          >
            {{ card.button }}
          </Button> -->
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Card from "@/components/ui/card/Card.vue";
import CardHeader from "@/components/ui/card/CardHeader.vue";
import CardTitle from "@/components/ui/card/CardTitle.vue";
import CardContent from "@/components/ui/card/CardContent.vue";
import Button from "@/components/ui/button/Button.vue";
const props = defineProps<{
  listData: any[];
  sectionTitle?: string;
  containerClass?: string;
}>();
</script>
