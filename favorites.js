// js/favorites.js - Local Storage Favorites Management

window.Favorites = (function() {
    const STORAGE_KEY = 'km_favorites';
    
    function getFavorites() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch(e) {
            return [];
        }
    }

    function saveFavorites(favs) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favs));
    }

    return {
        isFavorite: function(id) {
            const favs = getFavorites();
            return favs.some(f => f.id === id);
        },
        
        toggleFavorite: function(item) {
            let favs = getFavorites();
            const index = favs.findIndex(f => f.id === item.id);
            
            let isFavNow = false;
            if(index > -1) {
                // Remove
                favs.splice(index, 1);
            } else {
                // Add
                favs.push(item);
                isFavNow = true;
            }
            
            saveFavorites(favs);
            this.renderList(); // Update UI if needed
            return isFavNow;
        },
        
        renderList: function() {
            const container = document.getElementById('favorites-list');
            if(!container) return;
            
            const favs = getFavorites();
            const searchTerm = document.getElementById('fav-search') ? document.getElementById('fav-search').value.toLowerCase() : '';
            
            const filteredFavs = favs.filter(f => 
                f.korean.toLowerCase().includes(searchTerm) || 
                f.meaning.toLowerCase().includes(searchTerm)
            );
            
            if(filteredFavs.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <i class="far fa-folder-open"></i>
                        <p>저장된 표현이 없습니다.</p>
                    </div>
                `;
                return;
            }
            
            container.innerHTML = '';
            filteredFavs.forEach(item => {
                const el = document.createElement('div');
                el.className = 'expression-item';
                el.innerHTML = `
                    <div class="expr-info">
                        <h4>${item.korean}</h4>
                        <p>${item.meaning}</p>
                    </div>
                    <button class="icon-btn active fav-toggle-btn" data-id="${item.id}" data-korean="${item.korean}" data-meaning="${item.meaning}">
                        <i class="fas fa-star"></i>
                    </button>
                `;
                container.appendChild(el);
            });
            
            // Bind events for the new buttons
            container.querySelectorAll('.fav-toggle-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.toggleFavorite({
                        id: btn.getAttribute('data-id')
                    });
                });
            });
        }
    };
})();

document.addEventListener('DOMContentLoaded', () => {
    // Search listener
    const searchInput = document.getElementById('fav-search');
    if(searchInput) {
        searchInput.addEventListener('input', () => {
            if(window.Favorites) window.Favorites.renderList();
        });
    }
});
