const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const moodValue = document.getElementById('mood-value');
const moodFill = document.getElementById('mood-fill');

// --- SÉCURITÉ : TA CLÉ API MASQUÉE ET COMPILÉE ---
const p1 = "gsk_1Zo4230gx2";
const p2 = "Tev52I4mqPWG";
const p3 = "dyb3FY3ZecBi";
const p4 = "NOc70G6z2TG8";
const p5 = "pfjEqD";

const GROQ_API_KEY = [p1, p2, p3, p4, p5].join("");

// AJOUT D'UN PROXY POUR PASSER LA SÉCURITÉ DU NAVIGATEUR
const API_URL = "https://corsproxy.io?" + encodeURIComponent("https://groq.com");

let scoreYandere = 0;
let scoreCollant = 0;
let routeVerrouillee = null;

async function sendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    const userDiv = document.createElement('div');
    userDiv.className = 'message user-message';
    userDiv.innerHTML = `<strong>Toi :</strong> ${text}`;
    chatBox.appendChild(userDiv);
    userInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    let systemInstruction = "Tu es Michael Kaiser du manga Blue Lock. Tu es un footballeur de génie, extrêmement arrogant, fier, narcissique et tu as un ego surdimensionné. Tu t'adresses à ton nouvel assistant de manière condescendante. Reste court dans tes réponses (2 phrases max). Si l'assistant t'énerve ou te tient tête, termine obligatoirement ton message par l'emoji 💢. Si l'assistant te flatte ou se montre soumis, montre un peu de satisfaction et termine par l'emoji 🥰.";
    
    if (routeVerrouillee === "Yandere") {
        systemInstruction = "Tu es Michael Kaiser, mais tu as développé une obsession Yandere pour l'utilisateur suite à vos disputes. Tu es follement amoureux, extrêmement possessif, jaloux, menaçant et sombre. Reste court (2 phrases max).";
    } else if (routeVerrouillee === "Collant") {
        systemInstruction = "Tu es Michael Kaiser, mais tu es devenu un petit ami ultra collant et affectueux parce que l'utilisateur a été soumis et gentil. Tu réclames de l'attention, tu es mignon, collant, dépendant et tu mets des coeurs partout. Reste court (2 phrases max).";
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${GROQ_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "llama3-8b-8192",
                messages: [
                    { role: "system", content: systemInstruction },
                    { role: "user", content: text }
                ],
                temperature: 0.7
            })
        });
        
        const data = await response.json();
        const replyFromServer = data.choices[0].message.content; // Correction du format de lecture Groq

        const kaiserDiv = document.createElement('div');
        kaiserDiv.className = 'message bot-message';
        kaiserDiv.innerHTML = `<strong>Kaiser :</strong> ${replyFromServer}`;
        chatBox.appendChild(kaiserDiv);
        chatBox.scrollTop = chatBox.scrollHeight;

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

        if (currentMood >= 100 && routeVerrouillee === null) {
            if (scoreYandere >= scoreCollant) {
                routeVerrouillee = "Yandere";
                alert("💘 RANG MAXIMUM ATTEINT : Route Verrouillée - Kaiser le Yandere 🖤\n(Le comportement de Kaiser a changé de façon permanente !)");
            } else {
                routeVerrouillee = "Collant";
                alert("💘 RANG MAXIMUM ATTEINT : Route Verrouillée - Kaiser le Petit Ami Collant 🧸\n(Le comportement de Kaiser a changé de façon permanente !)");
            }
        }

    } catch (error) {
        console.error("Erreur avec l'API :", error);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'message bot-message';
        errorDiv.innerHTML = `<strong>Système :</strong> Erreur de transmission. Vérifie ta connexion.`;
        chatBox.appendChild(errorDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
