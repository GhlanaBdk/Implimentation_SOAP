from flask import Flask, request
from flask_cors import CORS  # Import CORS
import xml.etree.ElementTree as ET  # Import XML parser

app = Flask(__name__)
CORS(app)  # Active CORS

# Fonction exposée par le serveur SOAP
def get_greeting(name):
    return f"Hello, {name}!"

# Route pour la requête SOAP
@app.route('/soap', methods=['POST'])
def soap_service():
    try:
        data = request.data.decode('utf-8')  # Obtenir le corps de la requête SOAP
        # Analyser le XML reçu
        root = ET.fromstring(data)

        # Extraire le nom de la requête SOAP via le XML
        name = root.find('.//name').text  # Recherche de <name> dans le XML
        
        if name:
            greeting = get_greeting(name)  # Appeler la fonction qui génère la réponse

            # Créer la réponse SOAP
            response = f'''<?xml version="1.0" encoding="UTF-8"?>
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:web="http://localhost/soap">
   <soapenv:Header/>
   <soapenv:Body>
      <web:getGreetingResponse>
         <return>{greeting}</return>
      </web:getGreetingResponse>
   </soapenv:Body>
</soapenv:Envelope>'''
            return response, 200, {'Content-Type': 'text/xml'}
        else:
            # Si le nom n'est pas trouvé, renvoyer une erreur 400
            return "Invalid request: Missing <name>", 400
    except Exception as e:
        # En cas d'erreur, renvoyer une réponse avec le code 500
        return f"Error processing request: {str(e)}", 500

if __name__ == '__main__':
    app.run(debug=True)
