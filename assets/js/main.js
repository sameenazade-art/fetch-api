let loadbtn = document.querySelector(".load");
let clearbtn = document.querySelector(".clear");
let boxContainer = document.querySelector(".boxContainer");
let searchbtn = document.querySelector(".search");
let input = document.querySelector("input");

loadbtn.addEventListener("click", getProducts);
clearbtn.addEventListener("click", clearProducts);
searchbtn.addEventListener("click", searchProducts);

// 🔹 Шаблон карточки
function createCard(item) {
    return `
        <div class="box">
            <img src="${item.images[0]}" alt="${item.title}">
            <span>${item.category}</span>
            <h3 class="title">${item.title}</h3>
            <p class="desc">${item.description}</p>
            <div class="price-rating">
                <div class="price">$${item.price}</div>
                <div class="rating">${item.rating}</div>
            </div>
        </div>
    `;
}

// 🔹 Универсальная функция отрисовки
function renderProducts(products) {
    boxContainer.innerHTML = "";
    let html = "";

    products.forEach(item => {
        html += createCard(item);
    });

    boxContainer.innerHTML = html;
}

// 🔹 Загрузка всех продуктов
async function getProducts() {
    let total = document.getElementById('total');
    document.querySelector('.result').style.display = 'flex';
    total.innerText = 'Loading...';
    try {
        let response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
            throw new Error("Ошибка загрузки продуктов");
        }

        let data = await response.json();
        total.innerText = `Showing ${data.total} products`;
        renderProducts(data.products);

    } catch (error) {
        console.error(error);
    }
}

// 🔹 Очистка
function clearProducts() {
    boxContainer.innerHTML = "";
    input.value = "";
}

// 🔹 Поиск
async function searchProducts() {
    let value = input.value.trim();
    let total = document.getElementById('total');
    document.querySelector('.result').style.display = 'flex';
    total.innerText = 'Loading...';

    if (!value) return;

    try {
        let response = await fetch(
            `https://dummyjson.com/products/search?q=${encodeURIComponent(value)}`
        );



        if (!response.ok) {
            throw new Error("Ошибка поиска");
        }

        let data = await response.json();

        // console.log(data.total)
        total.innerText = `Showing ${data.total} products`;
        renderProducts(data.products);

    } catch (error) {
        console.error(error);
    }
}