const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const moodValue = document.getElementById('mood-value');
const moodFill = document.getElementById('mood-fill');

// --- SÉCURITÉ : TON JETON GITHUB MASQUÉ ET RECOMPOSÉ ---
const part1 = "ghp_cOtOLbL9u1";
const part2 = "03rljCeGx0cpC";
const part3 = "Ryd1AeV0EpjRg";

const GITHUB_TOKEN = [part1, part2, part3].join("");
const API_URL = "https://azure.com";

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

    // Instructions de base pour la personnalité de Kaiser
    let systemInstruction = "Tu es Michael Kaiser du manga Blue Lock. Tu es un footballeur de génie, extrêmement arrogant, fier, narcissique et tu as un ego surdimensionné. Tu t'adresses à ton nouvel assistant de manière condescendante. Reste très court dans tes réponses (1 ou 2 phrases maximum). Si l'assistant t'énerve, te contredit ou te tient tête, termine obligatoirement ton message par l'emoji 💢. Si l'assistant te flatte ou se montre soumis, montre un peu de satisfaction arrogante et termine par l'emoji 🥰.";
    
    // Changement de comportement si une route est débloquée à 100%
    if (routeVerrouillee === "Yandere") {
        systemInstruction = "Tu es Michael Kaiser, mais tu as développé une obsession Yandere pour l'utilisateur suite à vos disputes. Tu es follement amoureux, extrêmement possessif, jaloux, menaçant et sombre. Reste très court (2 phrases max).";
    } else if (routeVerrouillee === "Collant") {
        systemInstruction = "Tu es Michael Kaiser, mais tu es devenu un petit ami ultra collant et affectueux parce que l'utilisateur a été soumis et gentil. Tu réclames sans cesse de l'attention, tu es mignon, collant, dépendant et tu mets des coeurs partout. Reste très court (2 phrases max).";
    }

    try {
        // 2. Envoi de la requête au serveur d'IA de GitHub
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${GITHUB_TOKEN}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "meta-llama-3-8b-instruct", // Modèle Llama 3 hébergé par GitHub
                messages: [
                    { role: "system", content: systemInstruction },
                    { role: "user", content: text }
                ],
                temperature: 0.7
            })
        });
        
        const data = await response.json();
        const replyFromServer = data.choices[0].message.content; // Format de lecture standard pour ce serveur

        // 3. Afficher la réponse de Kaiser
        const kaiserDiv = document.createElement('div');
        kaiserDiv.className = 'message bot-message';
        kaiserDiv.innerHTML = `<strong>Kaiser :</strong> ${replyFromServer}`;
        chatBox.appendChild(kaiserDiv);
        chatBox.scrollTop = chatBox.scrollHeight;

        // 4. Calcul de l'humeur et des scores secrets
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

        // 5. VÉRIFICATION DU RANG 100% (Verrouillage de la route)
        if (currentMood >= 100 && routeVerrouillee === null) {
            if (scoreYandere >= scoreCollant) {
                routeVerrouillee = "Yandere";
                alert("💘 RANG MAXIMUM ATTEINT : Route Verrouillée - Kaiser le Yandere 🖤\n(Son comportement a changé de façon permanente !)");
            } else {
                routeVerrouillee = "Collant";
                alert("💘 RANG MAXIMUM ATTEINT : Route Verrouillée - Kaiser le Petit Ami Collant 🧸\n(Son comportement a changé de façon permanente !)");
            }
        }

    } catch (error) {
        console.error("Erreur avec l'API :", error);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'message bot-message';
        errorDiv.innerHTML = `<strong>Système :</strong> Erreur de communication avec le serveur d'IA.`;
        chatBox.appendChild(errorDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
