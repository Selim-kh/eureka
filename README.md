# Atelier Eureka Server

Équipe : Selim khaldi  
         ahmed bouallegue
         Dhia allegui 
         yasmine fehri 
         abdalah ghrissa
         yassine wesleti

## Lancement

1. **Eureka Server** (port 8761) : `mvn spring-boot:run` à la racine -> http://localhost:8761
2. **Meeting** (Node.js) :
   ```
   cd meeting
   npm install
   npm start                      # port 8083
   set PORT=8093 && npm start     # 2e instance (Windows cmd)
   ```
3. **Notification** (Python) :
   ```
   cd notification
   pip install -r requirements.txt
   uvicorn main:app --port 8084
   set PORT=8094 && uvicorn main:app --port 8094   # 2e instance
   ```
   (le port Eureka est lu depuis la variable `PORT`, gardez-le identique à `--port`)

## Vérification

- GET http://localhost:8083/api/meetings/hello
- GET http://localhost:8084/api/notifications/hello

## Capture du dashboard Eureka

_Ajouter ici la capture d'écran de http://localhost:8761_
