const sendBtn = document.getElementById('send-btn');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');
const moodValue = document.getElementById('mood-value');
const moodFill = document.getElementById('mood-fill');

// Compteurs invisibles pour tes routes amoureuses
let scoreYandere = 0;
let scoreCollant = 0;
let routeVerrouillee = null;

// Le "Cerveau" de Kaiser fait de vraies répliques du manga
function obtenirReponseKaiser(messageUtilisateur) {
    const msg = messageUtilisateur.toLowerCase();

    // Si le joueur a déjà débloqué une route spéciale à 100% d'affection
    if (routeVerrouillee === "Yandere") {
        if (msg.includes("pourquoi") || msg.includes("peur")) {
            return "Pourquoi tu recules ? Tu es à moi maintenant. Tout ce que tu as à faire, c'est me regarder... et seulement moi. 🖤";
        }
        return "Où que tu ailles, je te surveille. Tu as nourri mon obsession, ne crois pas pouvoir m'échapper désormais. 🖤";
    }
    
    if (routeVerrouillee === "Collant") {
        if (msg.includes("va t'en") || msg.includes("laisse moi")) {
            return "Mais pourquoi tu es méchante avec moi ? Je veux juste rester à tes côtés tout le temps ! Regarde-moi ! 🧸🥰";
        }
        return "Tu es si gentille avec ton Kaiser... Dis, on reste ensemble pour toujours ? Ne me laisse jamais seul ! 🧸🥰";
    }

    // --- DIALOGUE DE BASE (Kaiser arrogant) ---
    if (msg.includes("salut") || msg.includes("bonjour") || msg.includes("coucou")) {
        return "Tiens, voilà mon nouvel assistant. Ne te mets pas sur mon chemin et contente-toi de m'admirer. 🥰";
    }
    if (msg.includes("je t'aime") || msg.includes("beau") || msg.includes("fort") || msg.includes("bg")) {
        return "Hmph, tu as du goût, c'est évident. Tout le monde s'incline devant le génie de Michael Kaiser. 🥰";
    }
    if (msg.includes("nul") || msg.includes("imbécile") || msg.includes("idiot") || msg.includes("isagi")) {
        return "Répète un peu pour voir ?! Tu n'es qu'un simple roturier, tu as de la chance que je daigne te parler ! 💢";
    }
    if (msg.includes("football") || msg.includes("foot") || msg.includes("blue lock") || msg.includes("terrain")) {
        return "Le terrain est mon royaume, et je suis le roi. Toi, tu n'es là que pour ramasser mes ballons. 🥰";
    }
    if (msg.includes("assistant") || msg.includes("travail") || msg.includes("aide")) {
        return "Ton seul travail est de glorifier mon jeu. Ne gâche pas ma journée avec tes questions inutiles. 💢";
    }

    // Réponses au hasard si aucun mot-clé n'est trouvé
    const reponsesParDefaut = [
        "Ne me parle pas sur ce ton. Tu crois m'impressionner ? Tu n'es rien face à moi. 💢",
        "Hmph. Tes bavardages m'ennuient. Apporte-moi plutôt de l'eau et tais-toi. 💢",
        "Tu es bien audacieux pour un simple assistant. Mes répliques te dépassent. 💢"
    ];
    
    const indexAuHasard = Math.floor(Math.random() * reponsesParDefaut.length);
    return reponsesParDefaut[indexAuHasard];
}

function sendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    // 1. Afficher ton message d'abord
    const userDiv = document.createElement('div');
    userDiv.className = 'message user-message';
    userDiv.innerHTML = `<strong>Toi :</strong> ${text}`;
    chatBox.appendChild(userDiv);
    userInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    // 2. Lancer la réflexion de Kaiser (instantané et sans bug)
    setTimeout(() => {
        const replyFromServer = obtenirReponseKaiser(text);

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
            scoreYandere += 1; // Les disputes le rendent Yandere
        } else if (replyFromServer.includes("🥰")) {
            currentMood = Math.min(100, currentMood + 10);
            scoreCollant += 1; // Les flatteries le rendent collant
        }
        
        moodValue.innerText = currentMood;
        moodFill.style.width = currentMood + '%';

        // 5. VÉRIFICATION DU RANG 100% (Déblocage des fins !)
        if (currentMood >= 100 && routeVerrouillee === null) {
            if (scoreYandere >= scoreCollant) {
                routeVerrouillee = "Yandere";
                alert("💘 RANG MAXIMUM ATTEINT : Route Verrouillée - Kaiser le Yandere 🖤\n(Son comportement a changé de façon permanente !)");
            } else {
                routeVerrouillee = "Collant";
                alert("💘 RANG MAXIMUM ATTEINT : Route Verrouillée - Kaiser le Petit Ami Collant 🧸\n(Son comportement a changé de façon permanente !)");
            }
        }
    }, 500); // Petit délai de 0.5 seconde pour faire réaliste !
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });
