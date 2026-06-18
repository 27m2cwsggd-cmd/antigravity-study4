// js/app.js - Main UI interactions

document.addEventListener('DOMContentLoaded', () => {
    // ---- Auth Tabs ----
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');

    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all
            authTabs.forEach(t => t.classList.remove('active'));
            authForms.forEach(f => f.classList.remove('active'));
            
            // Add active class to clicked
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-target') + '-form';
            document.getElementById(targetId).classList.add('active');
        });
    });

    // ---- Bottom Navigation Tabs ----
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from all nav items and contents
            navItems.forEach(nav => nav.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active to clicked
            item.classList.add('active');
            const targetTab = item.getAttribute('data-tab');
            document.getElementById(targetTab).classList.add('active');
            
            // Refresh favorites if favorites tab clicked
            if(targetTab === 'tab-favorites') {
                if(window.Favorites) window.Favorites.renderList();
            }
        });
    });

    // ---- Situations Logic ----
    const situationCards = document.querySelectorAll('.situation-card');
    const situationsGrid = document.querySelector('.situation-grid');
    const situationDetails = document.getElementById('situation-details');
    const backBtn = document.getElementById('back-to-situations');
    const currentSituationTitle = document.getElementById('current-situation-title');
    const situationListContainer = document.getElementById('situation-list-container');

    const mockSituationsData = {
        'school': [
            { id: 's1', korean: '과제 제출 기한이 언제인가요?', meaning: '課題の提出期限はいつですか？', tone: '존댓말' },
            { id: 's2', korean: '오늘 수업 휴강인가요?', meaning: '今日の授業は休講ですか？', tone: '존댓말' }
        ],
        'friends': [
            { id: 'f1', korean: '오늘 끝나고 뭐해?', meaning: '今日終わってから何する？', tone: '반말' },
            { id: 'f2', korean: '주말에 같이 밥 먹을래?', meaning: '週末一緒にご飯食べる？', tone: '반말' }
        ],
        'restaurant': [
            { id: 'r1', korean: '여기 주문이요!', meaning: 'すみません、注文お願いします！', tone: '존댓말' },
            { id: 'r2', korean: '계산해 주세요.', meaning: 'お会計お願いします。', tone: '존댓말' }
        ],
        'job': [
            { id: 'j1', korean: '알바 면접 보러 왔는데요.', meaning: 'バイトの面接に来たのですが。', tone: '존댓말' },
            { id: 'j2', korean: '이거 어떻게 하는지 알려주세요.', meaning: 'これのやり方を教えてください。', tone: '존댓말' }
        ]
    };

    situationCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            const title = card.querySelector('h3').innerText;
            
            situationsGrid.classList.add('hidden');
            situationDetails.classList.remove('hidden');
            currentSituationTitle.innerText = title;
            
            // Render list
            situationListContainer.innerHTML = '';
            const items = mockSituationsData[category] || [];
            
            items.forEach(item => {
                const el = document.createElement('div');
                el.className = 'expression-item';
                
                const isFav = window.Favorites ? window.Favorites.isFavorite(item.id) : false;
                
                el.innerHTML = `
                    <div class="expr-info">
                        <h4>${item.korean}</h4>
                        <p>${item.meaning} <span class="badge" style="margin-left:8px; font-size:0.7rem">${item.tone}</span></p>
                    </div>
                    <button class="icon-btn fav-toggle-btn ${isFav ? 'active' : ''}" data-id="${item.id}" data-korean="${item.korean}" data-meaning="${item.meaning}">
                        <i class="${isFav ? 'fas' : 'far'} fa-star"></i>
                    </button>
                `;
                situationListContainer.appendChild(el);
            });
            
            // Add Fav Event Listeners
            document.querySelectorAll('.fav-toggle-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    if(!window.Favorites) return;
                    const id = btn.getAttribute('data-id');
                    const isNowFav = window.Favorites.toggleFavorite({
                        id: id,
                        korean: btn.getAttribute('data-korean'),
                        meaning: btn.getAttribute('data-meaning')
                    });
                    
                    if(isNowFav) {
                        btn.classList.add('active');
                        btn.innerHTML = '<i class="fas fa-star"></i>';
                    } else {
                        btn.classList.remove('active');
                        btn.innerHTML = '<i class="far fa-star"></i>';
                    }
                });
            });
        });
    });

    backBtn.addEventListener('click', () => {
        situationDetails.classList.add('hidden');
        situationsGrid.classList.remove('hidden');
    });

});

// Global UI Helpers
window.UI = {
    showLoading: function() {
        document.getElementById('loading-overlay').classList.remove('hidden');
    },
    hideLoading: function() {
        document.getElementById('loading-overlay').classList.add('hidden');
    }
};
