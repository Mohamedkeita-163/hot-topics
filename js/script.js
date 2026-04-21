const container = document.getElementById('main-content');
const links = document.querySelectorAll('nav a');
let url = './partials/home.html';

const loadContent = (urlFeed) => {
  container.innerHTML = '<p class="loading">Loading...</p>';

  fetch(urlFeed)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok: ' + response.status);
      }
      return response.text();
    })
    .then(html => {
      container.innerHTML = html;
    })
    .catch(error => {
      container.innerHTML = '<p class="loading">Error loading content. Please try again.</p>';
      console.error('Fetch error:', error);
    });
};

loadContent(url);

const selectContent = (event) => {
  event.preventDefault();

  const href = event.currentTarget.getAttribute('href');

  links.forEach(link => link.classList.remove('active'));
  event.currentTarget.classList.add('active');

  loadContent(href);
};

links.forEach(link => link.addEventListener('click', selectContent));
