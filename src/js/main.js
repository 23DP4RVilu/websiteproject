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

const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const cards = document.querySelectorAll(".kartite");

    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? "flex" : "none";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const wrapper = document.getElementById("kartiteWrapper");
  const createBtn = document.getElementById("createCardBtn");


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

  document.getElementById("searchInput").addEventListener("input", (e) => {
    const term = e.target.value.toLowerCase();
    const kartiteDivs = wrapper.querySelectorAll(".kartite");
    kartiteDivs.forEach(div => {
      const text = div.innerText.toLowerCase();
      div.style.display = text.includes(term) ? "" : "none";
    });
  });

  raditKartites();
});
