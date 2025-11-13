function applyTheme(theme) {
  const body = document.body;
  body.classList.remove("light", "dark");

  if (theme === "system") {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    body.classList.add(prefersDark ? "dark" : "light");
  } else {
    body.classList.add(theme);
  }
}

function setTheme(theme) {
  localStorage.setItem("theme", theme);
  applyTheme(theme);
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme") || "system";
  applyTheme(savedTheme);

  document.body.addEventListener("click", (e) => {
    if (e.target.matches("[data-theme]")) {
      e.preventDefault();
      const theme = e.target.getAttribute("data-theme");
      setTheme(theme);
    }
  });
});

document.querySelectorAll('.learn-more-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const modal = document.getElementById(btn.dataset.modal);
    modal.style.display = 'flex';
  });
});

document.querySelectorAll('.close').forEach(close => {
  close.addEventListener('click', () => {
    close.closest('.modal').style.display = 'none';
  });
});

window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.getElementById("kartiteWrapper");
  const createBtn = document.getElementById("createCardBtn");
  const searchInput = document.getElementById("searchInput");

  let kartites = JSON.parse(localStorage.getItem("kartites")) || [];

  function saglabatKartites() {
    localStorage.setItem("kartites", JSON.stringify(kartites));
  }

  function raditKartites() {
    wrapper.innerHTML = "";
    kartites.forEach((kartite, index) => {
      const div = document.createElement("div");
      div.classList.add("kartite");

      div.innerHTML = `
        <img src="${kartite.image}" alt="Avatar">
        <h4><b>${kartite.title}</b></h4>
        <p>${kartite.text}</p>
        <div class="actions">
          <button class="edit-btn">Edit</button>
          <button class="delete-btn">Delete</button>
        </div>
      `;

      div.querySelector(".edit-btn").addEventListener("click", () => {
        const newTitle = prompt("Jauns nosaukums:", kartite.title);
        const newText = prompt("Jauns apraksts:", kartite.text);
        const newImage = prompt("Jauna bildes saite (vai atstāj tukšu):", kartite.image);

        if (newTitle && newText) {
          kartites[index] = {
            title: newTitle,
            text: newText,
            image: newImage || kartite.image
          };
          saglabatKartites();
          raditKartites();
        }
      });

      div.querySelector(".delete-btn").addEventListener("click", () => {
        if (confirm("Vai tiešām dzēst šo kartīti?")) {
          kartites.splice(index, 1);
          saglabatKartites();
          raditKartites();
        }
      });

      wrapper.appendChild(div);
    });
  }

  createBtn.addEventListener("click", () => {
    const title = prompt("Ievadi kartītes nosaukumu:");
    const text = prompt("Ievadi aprakstu:");
    const image = prompt("Ievadi bildes URL (vai atstāj tukšu):", "src/images/kanye.jpg");

    if (title && text) {
      const newCard = { title, text, image };
      kartites.push(newCard);
      saglabatKartites();
      raditKartites();
    } else {
      alert("Kartītes nosaukums un apraksts ir obligāti!");
    }
  });

  searchInput.addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const kartiteDivs = wrapper.querySelectorAll(".kartite");
    kartiteDivs.forEach(div => {
      const text = div.innerText.toLowerCase();
      div.style.display = text.includes(term) ? "" : "none";
    });
  });

  raditKartites();
});

const API_URL = 'https://api.kanye.rest/';
const getQuoteBtn = document.getElementById('getQuoteBtn');
const errorMessage = document.getElementById('errorMessage');
const historyList = document.getElementById('historyList');
const kartiteWrapper = document.getElementById('kartiteWrapper');
const searchInput = document.getElementById('searchInput');

let lastQuote = '';

if (getQuoteBtn) {
  getQuoteBtn.addEventListener('click', fetchQuote);
}

async function fetchQuote() {
  errorMessage.textContent = '';
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Neizdevās iegūt datus no API.');
    const data = await response.json();

    if (!data.quote) throw new Error('Dati nav pieejami.');

    lastQuote = data.quote;
    createKanyeCard(data.quote);
    saveToHistory(data.quote);
  } catch (error) {
    errorMessage.textContent = error.message;
  }
}

function createKanyeCard(quote) {
  const card = document.createElement('div');
  card.classList.add('kartite');
  card.innerHTML = `
    <img src="src/images/kanye.jpg" alt="Kanye">
    <h4><b>Kanye</b></h4>
    <p>“${quote}”</p>
    <div class="actions">
      <button class="delete-quote-btn">Dzēst</button>
      <a href="#" class="learn-more-btn" data-modal="modal1"></a>
    </div>
  `;

  card.querySelector('.delete-quote-btn').addEventListener('click', () => {
    if (confirm('Vai tiešām dzēst šo citātu?')) {
      card.remove();
    }
  });

  kartiteWrapper.appendChild(card);
}

function saveToHistory(quote) {
  let history = JSON.parse(localStorage.getItem('kanyeHistory')) || [];
  history.unshift(quote);
  if (history.length > 5) history.pop();
  localStorage.setItem('kanyeHistory', JSON.stringify(history));
  showHistory();
}

function showHistory() {
  const history = JSON.parse(localStorage.getItem('kanyeHistory')) || [];
  if (historyList)
    historyList.innerHTML = history.map(q => `<li>“${q}”</li>`).join('');
}

function filterQuotes() {
  const filter = searchInput.value.toLowerCase();
  const cards = document.querySelectorAll('.kartite-wrapper .kartite');
  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(filter) ? 'flex' : 'none';
  });
}

if (searchInput) {
  searchInput.addEventListener('input', filterQuotes);
}
