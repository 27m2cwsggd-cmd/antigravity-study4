// js/gemini-api.js - Mock Gemini API Integration

document.addEventListener('DOMContentLoaded', () => {
    
    // ---- Translate / Recommend Feature ----
    const translateBtn = document.getElementById('translate-btn');
    const inputEl = document.getElementById('expression-input');
    const resultArea = document.getElementById('result-area');
    
    const resKorean = document.getElementById('result-korean');
    const resPronounce = document.getElementById('result-pronunciation');
    const resMeaning = document.getElementById('result-meaning');
    const resContext = document.getElementById('result-context');
    const saveBtn = document.getElementById('save-expression-btn');

    let currentResult = null;

    translateBtn.addEventListener('click', () => {
        const text = inputEl.value.trim();
        if(!text) {
            alert('표현을 입력해주세요.');
            return;
        }

        const tone = document.querySelector('input[name="tone"]:checked').value;
        
        window.UI.showLoading();
        
        // Mock API Call Delay
        setTimeout(() => {
            window.UI.hideLoading();
            
            // Generate mock response based on tone
            currentResult = {
                id: 'exp_' + Date.now(),
                korean: tone === '존댓말' ? '숙제 다 하셨어요?' : '숙제 다 했어?',
                pronunciation: tone === '존댓말' ? '[숙쩨 다 하셔써요]' : '[숙쩨 다 해써]',
                meaning: '宿題終わりましたか？ (숙제를 완료했는지 묻는 자연스러운 표현)',
                context: '학교나 학원에서 친구나 동기에게 주로 사용합니다.'
            };

            // Update UI
            resKorean.innerText = currentResult.korean;
            resPronounce.innerText = currentResult.pronunciation;
            resMeaning.innerText = currentResult.meaning;
            resContext.innerText = currentResult.context;
            
            // Check if already in favorites
            if(window.Favorites && window.Favorites.isFavorite(currentResult.id)) {
                saveBtn.classList.add('active');
                saveBtn.innerHTML = '<i class="fas fa-star"></i>';
            } else {
                saveBtn.classList.remove('active');
                saveBtn.innerHTML = '<i class="far fa-star"></i>';
            }

            resultArea.classList.remove('hidden');
        }, 1500);
    });

    saveBtn.addEventListener('click', () => {
        if(!currentResult || !window.Favorites) return;
        
        const isNowFav = window.Favorites.toggleFavorite({
            id: currentResult.id,
            korean: currentResult.korean,
            meaning: currentResult.meaning
        });
        
        if(isNowFav) {
            saveBtn.classList.add('active');
            saveBtn.innerHTML = '<i class="fas fa-star"></i>';
        } else {
            saveBtn.classList.remove('active');
            saveBtn.innerHTML = '<i class="far fa-star"></i>';
        }
    });

    // ---- Chat Feature ----
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');
    const chatMessages = document.getElementById('chat-messages');

    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender}-message`;
        msgDiv.innerHTML = `<div class="message-bubble">${text}</div>`;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    chatSendBtn.addEventListener('click', handleChatSend);
    chatInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') handleChatSend();
    });

    function handleChatSend() {
        const text = chatInput.value.trim();
        if(!text) return;
        
        appendMessage(text, 'user');
        chatInput.value = '';
        
        // Show loading indicator
        const loadingId = 'loading_' + Date.now();
        const loadingDiv = document.createElement('div');
        loadingDiv.id = loadingId;
        loadingDiv.className = `message ai-message`;
        loadingDiv.innerHTML = `<div class="message-bubble" style="opacity:0.6">입력중...</div>`;
        chatMessages.appendChild(loadingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Mock AI Response
        setTimeout(() => {
            document.getElementById(loadingId).remove();
            appendMessage(`"${text}"라는 질문에 대한 답변입니다. 한국어로는 보통 이렇게 말합니다!`, 'ai');
        }, 1500);
    }
});
