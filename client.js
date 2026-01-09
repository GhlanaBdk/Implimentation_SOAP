// Fonction pour envoyer la requête SOAP et traiter la réponse
async function sendSOAPRequest() {
    // Récupérer le nom saisi par l'utilisateur dans le champ de texte
    const name = document.getElementById("nameInput").value;

    // Vérifier si le champ de texte est vide
    if (!name) {
        alert("Veuillez entrer un nom !");
        return;
    }

    // Créer la requête SOAP en XML avec le nom dynamique
    const soapRequest = `<?xml version="1.0" encoding="UTF-8"?>
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:web="http://localhost/soap">
       <soapenv:Header/>
       <soapenv:Body>
          <web:getGreeting>
             <name>${name}</name>  <!-- Utilisation du nom dynamique -->
          </web:getGreeting>
       </soapenv:Body>
    </soapenv:Envelope>`;

    try {
        const response = await fetch('http://localhost:5000/soap', {
            method: 'POST',
            headers: {
                'Content-Type': 'text/xml'
            },
            body: soapRequest
        });

        const text = await response.text();
        console.log('Response from SOAP server:', text);

        // Extraire la réponse du serveur
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(text, "text/xml");

        // Utilisation de getElementsByTagNameNS pour accéder aux éléments avec un espace de noms
        const greetingElement = xmlDoc.getElementsByTagNameNS("http://localhost/soap", "getGreetingResponse")[0];
        const greeting = greetingElement.getElementsByTagName("return")[0].textContent;

        // Affichage de la réponse dans une alerte
        alert("Server Response: " + greeting);
    } catch (error) {
        console.error('Error during SOAP request:', error);
    }
}
