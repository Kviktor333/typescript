
interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

const modal = document.getElementById('my-modal') as HTMLDivElement;
const openModalBtn = document.getElementById('open-modal-btn') as HTMLButtonElement;
const closeModalBtn = document.getElementById('close-modal-btn') as HTMLSpanElement;
const postsContainer = document.getElementById('data-container') as HTMLDivElement;
const headerElement = document.getElementById('main-header') as HTMLElement;

function toggleModal(isOpen: boolean): void {
    if (isOpen) {
        modal.classList.remove('hidden');
    } else {
        modal.classList.add('hidden');
    }
}

if (openModalBtn) {
    openModalBtn.addEventListener('click', () => toggleModal(true));
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => toggleModal(false));
}

window.addEventListener('click', (event: MouseEvent) => {
    if (event.target === modal) {
        toggleModal(false);
    }
});

window.addEventListener('scroll', () => {
    const scrollY: number = window.scrollY;

    if (scrollY > 50) {
        headerElement.style.backgroundColor = '#222'; 
    } else {
        headerElement.style.backgroundColor = '#333'; 
    }
});

async function loadPosts(): Promise<void> {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
        
        const posts: Post[] = await response.json();

        postsContainer.innerHTML = '';

        posts.forEach((post: Post) => {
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

    } catch (error) {
        console.error('Помилка завантаження:', error);
        postsContainer.textContent = 'Не вдалося завантажити пости.';
    }
}

loadPosts();