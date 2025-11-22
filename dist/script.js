"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const modal = document.getElementById('my-modal');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const postsContainer = document.getElementById('data-container');
const headerElement = document.getElementById('main-header');
function toggleModal(isOpen) {
    if (isOpen) {
        modal.classList.remove('hidden');
    }
    else {
        modal.classList.add('hidden');
    }
}
if (openModalBtn) {
    openModalBtn.addEventListener('click', () => toggleModal(true));
}
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => toggleModal(false));
}
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        toggleModal(false);
    }
});
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
        headerElement.style.backgroundColor = '#222';
    }
    else {
        headerElement.style.backgroundColor = '#333';
    }
});
function loadPosts() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
            const posts = yield response.json();
            postsContainer.innerHTML = '';
            posts.forEach((post) => {
                const postDiv = document.createElement('div');
                postDiv.classList.add('post-item');
                const title = document.createElement('h3');
                title.textContent = post.title;
                const body = document.createElement('p');
                body.textContent = post.body;
                postDiv.appendChild(title);
                postDiv.appendChild(body);
                postsContainer.appendChild(postDiv);
            });
        }
        catch (error) {
            console.error('Помилка завантаження:', error);
            postsContainer.textContent = 'Не вдалося завантажити пости.';
        }
    });
}
loadPosts();
