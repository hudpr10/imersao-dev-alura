const cardContainer = document.querySelector(".card-container");
let data = [];

async function iniciarBusca() {
  const response = await fetch("./data.json");
  data = await response.json();

  renderizarPost(data);
}

function renderizarPost(data) {
  cardContainer.innerHTML = "";

  data.forEach((data) => {
    const article = document.createElement("article");
    article.classList.add("card");

    article.innerHTML += `
      <img src="${data.image}" alt="${data.name} capa" />
      <div>
        <h2>${data.name}</h2>
        <p>${data.developer} - ${data.publisher}</p>
        <ul>${data.tags
          .map((tag) => `<li>${tag}</li>`)
          .reduce((a, b) => a + b)}</ul>
        <p>${data.description}</p>
        <a href="${data.link} "target="_blank">Saiba Mais</a>
      </div>
    `;
    cardContainer.appendChild(article);
  });
}

iniciarBusca();

function buscarPost() {
  const input = document.querySelector("#input");
  const name = input.value.toLowerCase();

  const posts = data.filter(
    (data) =>
      data.name.toLowerCase().includes(name) ||
      data.description.toLowerCase().includes(name)
  );
  renderizarPost(posts);
}
