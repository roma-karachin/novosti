let news = [
  {
    title: "Прорыв в медицине: новые технологии лечения",
    text: "Современные медицинские технологии позволяют выявлять заболевания на ранних стадиях и повышают эффективность лечения пациентов.",
    category: "Наука",
    image: "https://picsum.photos/400/200?1",
    date: "6 мая 2026"
  },
  {
    title: "Мировой чемпионат по спорту завершился",
    text: "Крупнейшее спортивное событие года завершилось яркой победой одной из команд, которая показала высокий уровень подготовки.",
    category: "Спорт",
    image: "https://picsum.photos/400/200?2",
    date: "5 мая 2026"
  },
  {
    title: "Технологии будущего уже внедряются",
    text: "Искусственный интеллект и робототехника становятся частью повседневной жизни людей.",
    category: "Технологии",
    image: "https://picsum.photos/400/200?3",
    date: "4 мая 2026"
  },
  {
    title: "Экономика выходит на новый уровень",
    text: "Экономические процессы в мире постепенно стабилизируются после глобальных изменений.",
    category: "Экономика",
    image: "https://picsum.photos/400/200?4",
    date: "3 мая 2026"
  },
  {
    title: "Новые открытия в космосе",
    text: "Астрономы обнаружили новые объекты, которые могут изменить представление о Вселенной.",
    category: "Наука",
    image: "https://picsum.photos/400/200?5",
    date: "2 мая 2026"
  },
  {
    title: "Развитие цифровых технологий",
    text: "Цифровизация продолжает активно внедряться во все сферы жизни общества.",
    category: "Технологии",
    image: "https://picsum.photos/400/200?6",
    date: "1 мая 2026"
  }
];

function renderNews() {
  let container = document.getElementById("news-list");

  container.innerHTML = "";

  news.forEach(n => {
    let card = document.createElement("div");
    card.className = "news-card";

    card.innerHTML = `
      <img src="${n.image}">
      <div class="news-content">
        <h3>${n.title}</h3>
        <p class="date">${n.date} | ${n.category}</p>
        <p>${n.text}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

renderNews();