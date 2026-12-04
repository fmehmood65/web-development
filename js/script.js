// Beginner JavaScript: DOM events, filtering, favourites and validation.
const places = [
  {
    "id": "faisal",
    "name": "Faisal Mosque",
    "category": "Landmark",
    "location": "E-8, Islamabad",
    "description": "A famous mosque with a modern, tent-inspired design.",
    "detail": "Visit in the evening to see the mosque against the Margalla Hills. Dress respectfully and check visitor access.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/The_Faisal_Mosque_Islamabad.jpg?width=1000"
  },
  {
    "id": "monument",
    "name": "Pakistan Monument",
    "category": "Culture",
    "location": "Shakarparian",
    "description": "A flower-shaped monument celebrating Pakistan’s history.",
    "detail": "The nearby museum and viewpoint make this a good stop for learning about the country.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Pakistan_Monument,_Islamabad.jpg?width=1000"
  },
  {
    "id": "daman",
    "name": "Daman-e-Koh",
    "category": "Nature",
    "location": "Margalla Hills",
    "description": "A hillside viewpoint overlooking the capital.",
    "detail": "Enjoy panoramic views of Islamabad. Visibility is often better on clear days.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Daman-e-Koh,_Islamabad_1.jpg?width=1000"
  },
  {
    "id": "rawal",
    "name": "Rawal Lake",
    "category": "Nature",
    "location": "Lake View Park",
    "description": "A peaceful lake with walking areas and scenic views.",
    "detail": "Lake View Park is a popular place for a relaxing family outing.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Rawal_Lake.jpg?width=1000"
  },
  {
    "id": "lok",
    "name": "Lok Virsa Museum",
    "category": "Culture",
    "location": "Shakarparian",
    "description": "A museum featuring Pakistan’s traditional arts and heritage.",
    "detail": "Explore displays about regional crafts, music and cultural traditions.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Lok_virsa_museum_islamabad.png?width=1000"
  },
  {
    "id": "saidpur",
    "name": "Saidpur Village",
    "category": "Culture",
    "location": "Margalla foothills",
    "description": "A historic village with traditional architecture and cafés.",
    "detail": "Walk through the village to see older buildings and enjoy local food.",
    "image": "https://commons.wikimedia.org/wiki/Special:FilePath/Saidpur_Village.jpg?width=1000"
  }
];
const storageKey = 'islamabad-favourites';
function getSaved() {
  try { return JSON.parse(localStorage.getItem(storageKey)) || []; }
  catch (error) { return []; }
}
function saveList(ids) { localStorage.setItem(storageKey, JSON.stringify(ids)); }
function updateCount() {
document.querySelectorAll('.favourite-count').forEach(el => {
    const count = getSaved().length;
    el.textContent = count > 0 ? count : '';
});
  document.querySelectorAll('.save-button').forEach(button => {
    button.textContent = getSaved().includes(button.dataset.id) ? 'Remove place' : 'Save place';
  });
}
function toggleSaved(id) {
  const ids = getSaved();
  if (ids.includes(id)) saveList(ids.filter(item => item !== id));
  else saveList([...ids, id]);
  updateCount();
  renderFavourites();
}
function createCard(place) {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `<img src="${place.image}" alt="${place.name} in Islamabad" loading="lazy"><div class="card-content"><p class="tag">${place.category} · ${place.location}</p><h3>${place.name}</h3><p>${place.description}</p><div class="card-buttons"><button type="button" class="details-button" aria-expanded="false">View details</button><button type="button" class="save-button" data-id="${place.id}">Remove place</button></div><p class="details" hidden>${place.detail}</p></div>`;
  return card;
}
function renderFavourites() {
  const list = document.getElementById('favourites-list');
  if (!list) return;
  list.innerHTML = '';
  const saved = getSaved();
  places.filter(place => saved.includes(place.id)).forEach(place => list.appendChild(createCard(place)));
  document.getElementById('empty-message').hidden = saved.length > 0;
}
// Event delegation works for both original and newly created cards.
document.addEventListener('click', event => {
  const saveButton = event.target.closest('.save-button');
  if (saveButton) toggleSaved(saveButton.dataset.id);
  const detailsButton = event.target.closest('.details-button');
  if (detailsButton) {
    const details = detailsButton.closest('.card').querySelector('.details');
    details.hidden = !details.hidden;
    detailsButton.textContent = details.hidden ? 'View details' : 'Hide details';
    detailsButton.setAttribute('aria-expanded', String(!details.hidden));
  }
});
const search = document.getElementById('search');
const category = document.getElementById('category');
function filterPlaces() {
  if (!search || !category) return;
  let count = 0;
  document.querySelectorAll('#attraction-list .card').forEach(card => {
    const matchesText = card.dataset.search.includes(search.value.toLowerCase().trim());
    const matchesCategory = category.value === 'all' || card.dataset.category === category.value;
    card.hidden = !(matchesText && matchesCategory);
    if (!card.hidden) count++;
  });
  document.getElementById('results-message').textContent = count + ' place(s) found';
}
if (search && category) {
  search.addEventListener('input', filterPlaces);
  category.addEventListener('change', filterPlaces);
  filterPlaces();
}
const form = document.getElementById('contact-form');
if (form) form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const result = document.getElementById('form-message');
  if (!name || !email || !message) result.textContent = 'Please complete all fields.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) result.textContent = 'Please enter a valid email address.';
  else result.textContent = 'Form checked successfully. This demo does not send messages.';
});
updateCount();
renderFavourites();

// Mobile burger menu

const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () {
        mainNav.classList.toggle("active");

        menuButton.setAttribute(
            "aria-expanded",
            mainNav.classList.contains("active")
        );
    });
}