let items = JSON.parse(localStorage.getItem('cart')) || [];

function save() {
    localStorage.setItem('cart', JSON.stringify(items));
}

const burger = document.querySelector('.burger');
if (burger) {
    burger.addEventListener('click', () => {
        document.querySelector('.navigation').classList.toggle('open');
    });
}

const count = document.querySelector('.cart-count');
if (count) count.textContent = items.length;

document.querySelectorAll('.add-button').forEach((button) => {
    button.addEventListener('click', () => {
        const name = button.closest('.card').querySelector('h3').textContent;
        const img = button.closest('.card').querySelector('img').getAttribute('src');
        items.push({ name: name, price: Number(button.dataset.price), img: img });
        save();
        count.textContent = items.length;
    });
});

const list = document.querySelector('.cart-list');

function makeButton(text, action) {
    const button = document.createElement('button');
    button.textContent = text;
    button.addEventListener('click', () => {
        action();
        save();
        showCart();
    });
    return button;
}

const photos = {
    'Роза': 'rose.webp',
    'Тюльпан': 'tul.webp',
    'Хризантемы': 'hri.webp',
    'Ромашка': 'rom.png',
    'Пион': 'pion.webp',
    'Гипсофила': 'gips.webp'
};

function showCart() {
    list.innerHTML = '';
    let sum = 0;

    const names = [...new Set(items.map((item) => item.name))];

    names.forEach((name) => {
        const same = items.filter((item) => item.name === name);
        const flower = same[0];

        const li = document.createElement('li');
        li.innerHTML = `
            <img src="${photos[name]}" alt="${name}">
            <div class="info"><h3>${name}</h3><p>${flower.price} ₽ за штуку</p></div>
            <div class="counter"></div>
            <strong>${flower.price * same.length} ₽</strong>`;

        const amount = document.createElement('span');
        amount.textContent = same.length;

        li.querySelector('.counter').append(
            makeButton('−', () => items.splice(items.findIndex((item) => item.name === name), 1)),
            amount,
            makeButton('+', () => items.push({ ...flower }))
        );

        list.append(li);
        sum += flower.price * same.length;
    });

    document.querySelector('.total').textContent = sum;
    document.querySelector('.empty').hidden = items.length > 0;
}

if (list) {
    showCart();

    document.querySelector('.buy-button').addEventListener('click', () => {
        const message = document.querySelector('.message');
        if (items.length === 0) {
            message.textContent = 'Добавь цветы';
            return;
        }
        items = [];
        save();
        showCart();
        message.textContent = 'Спасибо за покупку! Уже собираем';
    });
}