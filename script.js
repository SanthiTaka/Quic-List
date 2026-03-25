const form = document.querySelector(".add-item-list");
const input = form.querySelector("input");
const itemList = document.querySelector(".item-list");
const alertBox = document.querySelector(".alert");
const closeBtn = document.querySelector(".close");

// função para criar item
function createItem(text) {
  const li = document.createElement("li");
  li.classList.add("item");

  li.innerHTML = `
    <label>
      <input type="checkbox">
      <span>${text}</span>
    </label>
    <button class="delete">
      <img src="/assets/icones/icon delete.svg" alt="Icone-Lixeira" />
    </button>
  `;

  return li;
}

// adicionar item
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const value = input.value.trim();

  if (value === "") return;

  const newItem = createItem(value);
  itemList.appendChild(newItem);

  input.value = "";
});

// remover item (event delegation)
itemList.addEventListener("click", function (event) {
  const deleteBtn = event.target.closest(".delete");

  if (deleteBtn) {
    const item = deleteBtn.closest(".item");
    item.remove();

    showAlert();
  }
});

// mostrar alerta
function showAlert() {
  alertBox.classList.remove("hidden");

  setTimeout(() => {
    alertBox.classList.add("hidden");
  }, 2000);
}

// fechar manual
closeBtn.addEventListener("click", () => {
  alertBox.classList.add("hidden");
});
