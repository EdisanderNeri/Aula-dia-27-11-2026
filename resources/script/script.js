const divlist = document.querySelector("#lista")

async function loadData() {
    const RESPONSE = await fetch(`https://api.tvmaze.com/shows`);
    return await RESPONSE.json();
}

const dados = await loadData();
console.log(dados);

dados.forEach((dados) => {
  divlist.innerHTML += `
    <div class="card">
      <img src="${dados.image.medium}">
      <p>ID: ${dados.id}</p>
      <p>Nome: ${dados.name}</p>
      <p>Language: ${dados.language}</p>
      <p>Premiered: ${dados.premiered}</p>
      <p>Ended: ${dados.ended}</p>
    </div>
  `;
});