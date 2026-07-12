const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const moodValue = document.getElementById('mood-value');
const moodFill = document.getElementById('mood-fill');

const GROQ_API_KEY = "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"; 
const API_URL = "https://groq.com";

async function sendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    // 1. On affiche TOUJOURS ton message d'abord (quoi qu'il arrive)
    const userDiv = document.createElement('div');
    userDiv.className = 'message user-message';
    userDiv.innerHTML = `<strong>Toi :</strong> ${text}`;
    chatBox.appendChild(userDiv);
    userInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    // 2. On tente de parler à Kaiser en ligne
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
                    {
                        role: "system",
                        content: "Tu es Michael Kaiser du manga Blue Lock. Tu es arrogant, fier et narcissique. Tu t'adresses à ton nouvel assistant de manière condescendante. Réponses courtes (2 phrases max). Termine par 💢 si tu es fâché, ou par 🥰 si tu es flatté."
                    },
                    { role: "user", content: text }
                ],
                temperature: 0.7
            })
        });
        
        if (!response.ok) {
            throw new Error("Problème avec la clé ou l'API");
        }

        const data = await response.json();
        const replyFromServer = data.choices[0].message.content; // Petite correction technique ici sur les crochets

        // 3. Afficher la réponse de Kaiser
        const kaiserDiv = document.createElement('div');
        kaiserDiv.className = 'message bot-message';
        kaiserDiv.innerHTML = `<strong>Kaiser :</strong> ${replyFromServer}`;
        chatBox.appendChild(kaiserDiv);
        chatBox.scrollTop = chatBox.scrollHeight;

        // 4. Bouger la jauge
        let currentMood = parseInt(moodValue.innerText);
        if (replyFromServer.includes("💢")) {
            currentMood = Math.max(0, currentMood - 10);
        } else if (replyFromServer.includes("🥰")) {
            currentMood = Math.min(100, currentMood + 15);
        }
        moodValue.innerText = currentMood;
        moodFill.style.width = currentMood + '%';

    } catch (error) {
        // En cas d'erreur de sécurité du navigateur, on affiche un message d'erreur dans le chat
        const errorDiv = document.createElement('div');
        errorDiv.className = 'message bot-message';
        errorDiv.innerHTML = `<strong>Système :</strong> Connexion bloquée par le navigateur.`;
        chatBox.appendChild(errorDiv);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
