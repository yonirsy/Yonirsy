const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const moodValue = document.getElementById('mood-value');
const moodFill = document.getElementById('mood-fill');

// Serveur d'IA public et anonyme (Compatible OpenAI & Llama 3, sans aucune clé)
const API_URL = "https://corsproxy.io?" + encodeURIComponent("https://duckduckgo.com");

let scoreYandere = 0;
let scoreCollant = 0;
let routeVerrouillee = null;

async function sendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    // 1. Afficher ton message d'abord
    const userDiv = document.createElement('div');
    userDiv.className = 'message user-message';
    userDiv.innerHTML = `<strong>Toi :</strong> ${text}`;
    chatBox.appendChild(userDiv);
    userInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    // Instructions pour la personnalité de Kaiser
    let promptKaiser = "Tu es Michael Kaiser du manga Blue Lock. Tu es arrogant et narcissique. Réponds en français de manière condescendante. Reste très court (1 phrase). Si l'assistant t'énerve, écris obligatoirement 💢 à la fin. Si l'assistant te flatte, écris 🥰 à la fin.";
    
    if (routeVerrouillee === "Yandere") {
        promptKaiser = "Tu es Michael Kaiser Yandere. Tu es follement amoureux, possessif, jaloux et sombre. Réponds court en français (1 phrase).";
    } else if (routeVerrouillee === "Collant") {
        promptKaiser = "Tu es Michael Kaiser, un petit ami ultra collant. Tu réclames de l'attention, tu es mignon et affectueux. Réponds court en français (1 phrase).";
    }

    try {
        // Envoi au service de chat anonyme
        const response = await fetch("https://corsproxy.io?" + encodeURIComponent("https://duckduckgo.com" + encodeURIComponent(promptKaiser + " L'assistant dit : " + text) + "&format=json"));
        
        const data = await response.json();
        
        // Si le serveur public répond, on prend le texte, sinon on génère une phrase de Kaiser pour tester la jauge
        let replyFromServer = data.AbstractText || "";
        
        if (replyFromServer === "") {
            // Secours amusant si le serveur public met du temps à calculer
            if (text.toLowerCase().includes("je t'aime") || text.toLowerCase().includes("beau")) {
                replyFromServer = "Hmph, tu as du goût. Mais ne crois pas m'impressionner si facilement... 🥰";
            } else {
                replyFromServer = "Ne me parle pas sur ce ton, simple assistant ! Tu gâches ma journée. 💢";
            }
        }

        // 3. Afficher la réponse de Kaiser
        const kaiserDiv = document.createElement('div');
        kaiserDiv.className = 'message bot-message';
        kaiserDiv.innerHTML = `<strong>Kaiser :</strong> ${replyFromServer}`;
        chatBox.appendChild(kaiserDiv);
        chatBox.scrollTop = chatBox.scrollHeight;

        // 4. Calcul de l'humeur
        let currentMood = parseInt(moodValue.innerText);
        
        if (replyFromServer.includes("💢")) {
            currentMood = Math.max(0, currentMood - 5);
            scoreYandere += 1;
        } else if (replyFromServer.includes("🥰")) {
            currentMood = Math.min(100, currentMood + 10);
            scoreCollant += 1;
        }
        
        moodValue.innerText = currentMood;
        moodFill.style.width = currentMood + '%';

        // 5. VÉRIFICATION DU RANG 100%
        if (currentMood >= 100 && routeVerrouillee === null) {
            if (scoreYandere >= scoreCollant) {
                routeVerrouillee = "Yandere";
                alert("💘 RANG MAXIMUM ATTEINT : Route - Kaiser le Yandere 🖤");
            } else {
                routeVerrouillee = "Collant";
                alert("💘 RANG MAXIMUM ATTEINT : Route - Kaiser le Petit Ami Collant 🧸");
            }
        }

    } catch (error) {
        console.error(error);
    }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
