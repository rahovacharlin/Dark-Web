function extractData() {
    const link = document.getElementById('fbLink').value;
    
    if(link === "") {
        alert("Veuillez entrer un lien !");
        return;
    }

    // Simulation de chargement
    document.querySelector('.btn-neon').innerText = "EXTRACTION EN COURS...";
    
    setTimeout(() => {
        // Remplissage de données fictives pour la démo
        document.getElementById('resName').innerText = "Anonyme_User_X";
        document.getElementById('resBirth').innerText = "01/01/1990";
        document.getElementById('resID').innerText = "1000" + Math.floor(Math.random() * 100000000);
        document.getElementById('resToken').innerText = "EAAG" + Math.random().toString(36).substring(2, 15).toUpperCase();
        document.getElementById('resCookie').innerText = "datr=" + Math.random().toString(36).substring(2, 12) + "; sb=" + Math.random().toString(36).substring(2, 12);

        // Affichage de la zone de résultat
        document.getElementById('resultArea').classList.remove('hidden');
        document.querySelector('.btn-neon').innerText = "EXTRACTION TERMINÉE";
    }, 1500);
          }
