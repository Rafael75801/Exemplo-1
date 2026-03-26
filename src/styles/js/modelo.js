const newsArticles = [
  {
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80",
    imageAlt: "Alunos jogando futebol no campo da escola",
    category: "Esportes",
    title: "Time de futebol da escola vence campeonato interescolar pela terceira vez consecutiva",
    excerpt: "Com uma atuação impecável na final, nosso time conquistou mais um título e garantiu vaga na fase regional. O destaque foi o aluno Pedro Henrique, autor de dois gols decisivos.",
    author: "Lucas Oliveira",
    date: "24 de Fev"
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    imageAlt: "Apresentação de teatro dos alunos no palco da escola",
    category: "Cultura",
    title: 'Grupo de teatro apresenta adaptação de "O Auto da Compadecida" e emociona plateia',
    excerpt: "A montagem, dirigida pela professora Ana Paula, contou com cenário e figurinos criados inteiramente pelos alunos do 9º ano nas aulas de arte.",
    author: "Camila Rodrigues",
    date: "23 de Fev"
  },
  {
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80",
    imageAlt: "Alunos lendo na biblioteca da escola",
    category: "Educação",
    title: "Biblioteca recebe doação de 500 novos livros e amplia acervo de literatura juvenil",
    excerpt: "A campanha 'Leia e Passe Adiante', organizada pelo clube de leitura, arrecadou centenas de títulos que agora estão disponíveis para toda a comunidade escolar.",
    author: "Beatriz Ferreira",
    date: "22 de Fev"
  }
];

const videos = [
  {
    title: "Entrevista com o novo diretor da escola",
    description: "Prof. Carlos Eduardo fala sobre seus planos para o ano letivo",
    duration: "12:34"
  },
  {
    title: "Como funciona o clube de robótica?",
    description: "Alunos mostram seus projetos e ensinam conceitos de programação",
    duration: "8:20"
  },
  {
    title: "Tour pela nova sala de informática",
    description: "Conheça os equipamentos e softwares disponíveis para os estudantes",
    duration: "5:45"
  }
];

const footerSections = ["Notícias", "Esportes", "Cultura", "Opinião", "Entretenimento", "Quadrinhos"];

document.addEventListener("DOMContentLoaded", () => {
  // Date
  const dateEl = document.getElementById("current-date");
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString("pt-BR", {
      weekday: "long", year: "numeric", month: "long", day: "numeric"
    });
  }

  // News Grid
  const grid = document.getElementById("news-grid");
  if (grid) {
    grid.innerHTML = newsArticles.map(a => `
      <article class="news-card">
        <div class="news-card-image">
          <img src="${a.image}" alt="${a.imageAlt}" loading="lazy">
        </div>
        <span class="category-badge" style="margin-top:0.75rem">${a.category}</span>
        <h3>${a.title}</h3>
        <p class="body-text-sm">${a.excerpt}</p>
        <p class="article-meta">${a.author} &bull; ${a.date}</p>
      </article>
    `).join("");
  }

  // Video List
  const videoList = document.getElementById("video-list");
  if (videoList) {
    videoList.innerHTML = videos.map(v => `
      <div class="video-item">
        <div class="video-thumb">▶</div>
        <div class="video-item-info">
          <h4>${v.title}</h4>
          <p>${v.description}</p>
          <span class="video-duration">${v.duration}</span>
        </div>
      </div>
    `).join("");
  }

  // Footer sections
  const footerList = document.getElementById("footer-sections");
  if (footerList) {
    footerList.innerHTML = footerSections.map(s =>
      <li><a href="#">${s}</a></li>
    ).join("");
  }
});
