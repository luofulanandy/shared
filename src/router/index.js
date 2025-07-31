export const routes = [
    {
        path: '/',
        name: 'Home',
        component: () => import('@/views/Home.vue'),
        meta: {
            title: 'P5 Cassino | Jogos Online, Slots e Esportes – P5.com',
            desc: '🎰 Bem-vindo ao P5 Cassino. Jogue slots, cassino ao vivo e esportes com bônus diários e suporte 24h. Aproveite agora!',
            canonical: '/',
        }
    },
    {
        path: '/cassino',
        name: 'Cassino',
        component: () => import('@/views/Cassino.vue'),
        meta: {
            title: 'Cassino Online – Roleta, Blackjack e Baccarat | P5.com',
            desc: 'Entre no cassino online do P5.com. Jogue roleta, blackjack e mais com bônus exclusivos e diversão garantida.',
            canonical: '/cassino',
        }
    },
    {
        path: '/slots',
        name: 'Slots',
        component: () => import('@/views/Slots.vue'),
        meta: {
            title: 'Slots Online – Caça-Níqueis com Bônus | P5.com',
            desc: 'Descubra os melhores jogos de slots no P5.com. Caça-níqueis com rodadas grátis, jackpots e bônus especiais!',
            canonical: '/slots',
        }
    },
    {
        path: '/esportes',
        name: 'Esportes',
        component: () => import('@/views/Esportes.vue'),
        meta: {
            title: 'Apostas Esportivas Online – Futebol, Basquete e Mais | P5',
            desc: 'Aposte em esportes com as melhores odds no P5.com. Futebol, tênis, basquete e muito mais com promoções diárias.',
            canonical: '/esportes',
        }
    },
    {
        path: '/ao-vivo',
        name: 'AoVivo',
        component: () => import('@/views/AoVivo.vue'),
        meta: {
            title: 'Cassino Ao Vivo – Crupiês Reais 24h | P5.com',
            desc: 'Experiência de cassino ao vivo com crupiês reais. Jogue em tempo real roleta, baccarat, blackjack e mais no P5.',
            canonical: '/ao-vivo',
        }
    },
    {
        path: '/promocoes',
        name: 'Promocoes',
        component: () => import('@/views/Promocoes.vue'),
        meta: {
            title: 'Promoções Exclusivas – Bônus, Cashback e Rodadas Grátis | P5',
            desc: 'Confira todas as promoções do P5.com: bônus de boas-vindas, cashback VIP, rodadas grátis e muito mais!',
            canonical: '/promocoes',
        }
    },
    {
        path: '/vip',
        name: 'VIP',
        component: () => import('@/views/Vip.vue'),
        meta: {
            title: 'Programa VIP P5 – Vantagens Exclusivas para Jogadores | P5.com',
            desc: 'Seja um membro VIP do P5.com e ganhe benefícios exclusivos como bônus personalizados, suporte premium e limites maiores.',
            canonical: '/vip',
        }
    },
    {
        path: '/app',
        name: 'App',
        component: () => import('@/views/AppView.vue'),
        meta: {
            title: 'Baixe o App P5 – Jogue Cassino e Esportes no Celular | P5',
            desc: 'Com o aplicativo oficial do P5.com, você joga onde quiser. Disponível para Android e iOS, com segurança total!',
            canonical: '/app',
        }
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('@/views/Login.vue'),
        meta: {
            title: 'Login P5 – Acesse sua Conta com Segurança | P5.com',
            desc: 'Faça login no P5.com e aproveite slots, esportes, cassino ao vivo e promoções exclusivas com total segurança.',
            canonical: '/login',
        }
    }
]

export default routes
