import fs from 'fs';
import path from 'path';

// Meta data mapping based on routes
const getMetaData = (routePath) => {
  switch (routePath) {
    case "/":
      return {
        title: "3ss.com – Cassino Online da 3ss no Brasil",
        description: "Jogue no 3ss.com, o cassino online da 3ss no Brasil. Slots, roleta, blackjack e bônus exclusivos com segurança e diversão."
      };
    case "/3ss-promocoes":
      return {
        title: "3ss.com – Promoções e Ofertas do Cassino 3ss",
        description: "Acesse o 3ss.com – Promoções imperdíveis da 3ss com bônus de boas-vindas, cashback e ofertas especiais para cassino e apostas."
      };
    case "/3ss-slots":
      return {
        title: "3ss.com Slots – Caça-Níqueis Online da 3ss",
        description: "No 3ss.com Slots você encontra caça-níqueis online com bônus, rodadas grátis e jackpots progressivos em um cassino seguro no Brasil."
      };
    case "/3ss-jogos":
      return {
        title: "3ss.com Jogos – Diversão Online e Bônus Especiais",
        description: "Descubra o 3ss.com Jogos. Diversão online com slots, cassino ao vivo, blackjack e esportes. Bônus e promoções exclusivas da 3ss."
      };
    case "/3ss-baixar":
      return {
        title: "Baixar 3ss.com App – Instale Agora no Seu Celular",
        description: "Baixe o app 3ss.com e jogue cassinos, slots e esportes no seu celular com rapidez e segurança. Download fácil para Android e iOS."
      };
    case "/3ss-sobre":
      return {
        title: "3ss.com – Sobre a 3ss e Sua Plataforma de Jogos",
        description: "Descubra a história da 3ss.com, líder em jogos online. Slots, pôquer, esportes e promoções exclusivas com total segurança."
      };
    case "/3ss-registrar":
      return {
        title: "Registrar 3ss.com – Cadastre-se na 3ss com Segurança",
        description: "Crie sua conta na 3ss.com em poucos minutos. Registrar 3ss.com é rápido, seguro e dá acesso a cassino, slots e apostas esportivas exclusivas."
      };
    case "/3ss-suporte":
      return {
        title: "Suporte – 3ss.com | Ajuda e Atendimento 24h",
        description: "Acesse o Suporte – 3ss.com e receba ajuda 24h em português. Atendimento para depósitos, jogos, bônus e cadastro na 3ss."
      };
    case "/login":
      return {
        title: "Login 3ss.com – Acesse Sua Conta",
        description: "Faça login na 3ss.com e acesse sua conta para jogar cassino online, slots e apostas esportivas com segurança."
      };
    default:
      return {
        title: "3ss.com – Cassino Online da 3ss no Brasil",
        description: "Jogue no 3ss.com, o cassino online da 3ss no Brasil. Slots, roleta, blackjack e bônus exclusivos com segurança e diversão."
      };
  }
};

// Function to update canonical URLs and meta tags in HTML files
function updateCanonicalUrlsAndMeta() {
  const distDir = './dist';
  const baseUrl = 'https://3sscom-3ss.com';
  
  // Read all files in dist directory
  const files = fs.readdirSync(distDir);
  
  files.forEach(file => {
    if (file.endsWith('.html')) {
      const filePath = path.join(distDir, file);
      let content = fs.readFileSync(filePath, 'utf8');
      
      // Determine the canonical path based on filename
      let canonicalPath;
      if (file === 'index.html') {
        canonicalPath = '/';
      } else {
        // Remove .html extension and add leading slash
        canonicalPath = '/' + file.replace('.html', '');
      }
      
      const canonicalUrl = baseUrl + canonicalPath;
      
      // Get meta data for this route
      const metaData = getMetaData(canonicalPath);
      
      console.log(`Updating ${file} -> ${canonicalUrl}`);
      console.log(`  Title: ${metaData.title}`);
      console.log(`  Description: ${metaData.description}`);
      
      // Replace the existing canonical link
      let updatedContent = content.replace(
        /<link rel="canonical" href="[^"]*">/g,
        `<link rel="canonical" href="${canonicalUrl}">`
      );
      
      // Update title tag
      updatedContent = updatedContent.replace(
        /<title>[^<]*<\/title>/g,
        `<title>${metaData.title}</title>`
      );
      
      // Update meta description
      updatedContent = updatedContent.replace(
        /<meta name="description" content="[^"]*">/g,
        `<meta name="description" content="${metaData.description}">`
      );
      
      // Update Open Graph title
      updatedContent = updatedContent.replace(
        /<meta property="og:title" content="[^"]*">/g,
        `<meta property="og:title" content="${metaData.title}">`
      );
      
      // Update Open Graph description
      updatedContent = updatedContent.replace(
        /<meta property="og:description" content="[^"]*">/g,
        `<meta property="og:description" content="${metaData.description}">`
      );
      
      // Update Twitter Card title
      updatedContent = updatedContent.replace(
        /<meta name="twitter:title" content="[^"]*">/g,
        `<meta name="twitter:title" content="${metaData.title}">`
      );
      
      // Update Twitter Card description
      updatedContent = updatedContent.replace(
        /<meta name="twitter:description" content="[^"]*">/g,
        `<meta name="twitter:description" content="${metaData.description}">`
      );
      
      // Write the updated content back to the file
      fs.writeFileSync(filePath, updatedContent);
    }
  });
  
  console.log('Canonical URLs and meta tags updated successfully!');
}

// Run the update
updateCanonicalUrlsAndMeta(); 