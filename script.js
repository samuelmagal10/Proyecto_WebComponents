// === Pokemon Card ===
class PokemonCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const name = this.getAttribute('name');
        const img = this.getAttribute('img');
        const type = this.getAttribute('type');

        const typeColors = {
            Fuego: '#F08030',
            Agua: '#6890F0',
            Planta: '#78C850',
            Eléctrico: '#F8D030',
            Psíquico: '#F85888',
            Dragón: '#7038F8',
            Hielo: '#98D8D8',
            Acero: '#B8B8D0',
            Normal: '#A8A878',
            Fantasma: '#705898',
            Hada: '#EE99AC',
            Volador: '#A890F0',
            Tierra: '#E0C068',
            Lucha: '#C03028'
        };

        const mainType = type.split(" / ")[0];
        const color = typeColors[mainType] || '#a0c4ff';

        this.style.setProperty('--color', color);

        this.shadowRoot.innerHTML = `
            <style>
                .flip-card {
                    background-color: transparent;
                    width: 180px;
                    height: 240px;
                    perspective: 1000px;
                    cursor: pointer;
                }
            
                .flip-card-inner {
                    position: relative;
                    width: 100%;
                    height: 100%;
                    text-align: center;
                    transition: transform 0.6s;
                    transform-style: preserve-3d;
                    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
                    border-radius: 12px;
                }
            
                .flip-card.flipped .flip-card-inner {
                    transform: rotateY(180deg);
                }
            
                .flip-card-front,
                .flip-card-back {
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    backface-visibility: hidden;
                    border-radius: 12px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    padding: 1rem;
                    box-sizing: border-box;
                }
            
                .flip-card-front {
                    background: linear-gradient(to bottom right, #ffffff, var(--color, #d0eaff));
                    border: 3px solid var(--color, #4a90e2);
                }
            
                .flip-card-back {
                    background: #f7f7f7;
                    transform: rotateY(180deg);
                    border: 3px dashed var(--color, #4a90e2);
                    color: #333;
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }
            
                .pokemon-img {
                    width: 90px;
                    height: 90px;
                    object-fit: contain;
                    margin-bottom: 0.5rem;
                }
            
                .pokemon-name {
                    font-size: 1.2rem;
                    margin: 0;
                    color: #004d99;
                }
            
                .pokemon-type {
                    font-size: 0.9rem;
                    color: #666;
                    background-color: rgba(255, 255, 255, 0.7);
                    padding: 0.2rem 0.5rem;
                    border-radius: 12px;
                }
            </style>
            <div class="flip-card">
                <div class="flip-card-inner">
                    <div class="flip-card-front">
                        <img class="pokemon-img" src="${img}" alt="${name}" />
                        <h2 class="pokemon-name">${name}</h2>
                        <p class="pokemon-type">Tipo: ${type}</p>
                    </div>
                    <div class="flip-card-back">
                        <h3>¡${name} te saluda!</h3>
                        <p>Este es un Pokémon legendario del tipo ${type}.</p>
                        <p>Haz clic para volver</p>
                    </div>
                </div>
            </div>
        `;

        this.shadowRoot.querySelector('.flip-card').addEventListener('click', (e) => {
            this.shadowRoot.querySelector('.flip-card').classList.toggle('flipped');
        });
    }
}
customElements.define('pokemon-card', PokemonCard);

// === Search Bar ===
class SearchBar extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                .search-bar {
                    margin-bottom: 2rem;
                }
            
                .search-bar input {
                    padding: 0.8rem;
                    width: 300px;
                    font-size: 1rem;
                    border-radius: 20px;
                    border: 2px solid #a0c4ff;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                    transition: all 0.3s ease;
                }
            
                .search-bar input:focus {
                    outline: none;
                    border-color: #4a90e2;
                    box-shadow: 0 2px 8px rgba(74, 144, 226, 0.2);
                }
            </style>
            <div class="search-bar">
                <input type="text" placeholder="Buscar Pokémon..." />
            </div>
        `;
    }

    connectedCallback() {
        this.shadowRoot.querySelector('input').addEventListener('input', (e) => {
            const event = new CustomEvent('search-change', {
                detail: e.target.value,
                bubbles: true,
                composed: true
            });
            this.dispatchEvent(event);
        });
    }
}
customElements.define('search-bar', SearchBar);

// === Encyclopedia App ===
class EncyclopediaApp extends HTMLElement {
    constructor() {
        super();
        this.pokemonData = [
            { name: "Rayquaza", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/384.png", type: "Dragón / Volador" },
            { name: "Arceus", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/493.png", type: "Normal" },
            { name: "Giratina", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/487.png", type: "Fantasma / Dragón" },
            { name: "Mewtwo", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/150.png", type: "Psíquico" },
            { name: "Zacian", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/888.png", type: "Hada / Acero" },
            { name: "Kyurem", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/646.png", type: "Dragón / Hielo" },
            { name: "Xerneas", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/718.png", type: "Hada" },
            { name: "Lugia", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/249.png", type: "Psíquico / Volador" },
            { name: "Latias", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/380.png", type: "Dragón / Psíquico" },
            { name: "Latios", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/381.png", type: "Dragón / Psíquico" },
            { name: "Groudon", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/383.png", type: "Tierra" },
            { name: "Kyogre", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/382.png", type: "Agua" },
            { name: "Palkia", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/484.png", type: "Agua / Dragón" },
            { name: "Zekrom", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/644.png", type: "Dragón / Eléctrico" },
            { name: "Reshiram", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/643.png", type: "Dragón / Fuego" },
            { name: "Zamazenta", img: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/889.png", type: "Lucha / Acero" }
        ];
    }

    connectedCallback() {
        this.render();

        this.querySelector('search-bar').addEventListener('search-change', (e) => {
            const query = e.detail.toLowerCase();
            const filtered = this.pokemonData.filter(p => p.name.toLowerCase().includes(query) || p.type.toLowerCase().includes(query));
            this.renderCards(filtered);
        });
    }

    render() {
        this.innerHTML = `
            <h1>Mini Enciclopedia Pokémon Legendarios</h1>
            <search-bar></search-bar>
            <div id="card-container"></div>
        `;
        this.renderCards(this.pokemonData);
    }

    renderCards(data) {
        const container = this.querySelector('#card-container');
        container.innerHTML = '';
        const fragment = document.createDocumentFragment();
        data.forEach(pokemon => {
            const card = document.createElement('pokemon-card');
            card.setAttribute('name', pokemon.name);
            card.setAttribute('img', pokemon.img);
            card.setAttribute('type', pokemon.type);
            fragment.appendChild(card);
        });
        container.appendChild(fragment);
    }
}
customElements.define('encyclopedia-app', EncyclopediaApp);