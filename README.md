FashionMNIST Classification – Full Stack ML Project



🎯 Objectif du projet



L’objectif de ce projet est de concevoir une application complète de classification d’images de vêtements à partir du dataset \*\*FashionMNIST\*\*, en mettant en œuvre l’ensemble du cycle de vie d’un projet Machine Learning moderne, depuis l’exploration des données jusqu’au déploiement final.



Le projet combine :

\- Machine Learning / Deep Learning

\- Backend API (FastAPI)

\- Frontend interactif (React)

\- Containerisation avec Docker

\- Automatisation CI/CD avec GitHub Actions



🧠 Description générale



L’application permet à un utilisateur de :

\- Télécharger une image de vêtement (28x28, niveaux de gris)

\- Obtenir une prédiction automatique de la classe (T-shirt, Sneaker, Coat, etc.)

\- Visualiser la confiance du modèle via une interface graphique moderne



🗂️ Structure du projet

classification-fashion-mnist/

│

├── api/ # Backend FastAPI

├── frontend/ # Frontend React

├── models/ # Modèle entraîné (.h5)

├── notebooks/ # Notebooks EDA \& ML

├── Dockerfile.backend

├── Dockerfile.frontend

├── docker-compose.yml

├── requirements.txt

└── README.md


📅 Étapes du projet



🟢 Phase 1 – Foundations \& Data (Week 1)

\- Configuration de l’environnement

\- Analyse exploratoire des données (EDA)

\- Visualisation et compréhension du dataset FashionMNIST



🟢 Phase 2 – Machine Learning Pipeline (Weeks 2–3)

\- Prétraitement des données

\- Entraînement d’un modèle CNN

\- Suivi des expériences avec MLflow

\- Sauvegarde du meilleur modèle



🟢 Phase 3 – Intégration \& Déploiement (Weeks 4–6)

\- Backend FastAPI avec endpoints `/predict` et `/health`

\- Frontend React avec upload d’image, preview et résultats

\- Containerisation complète avec Docker

\- Orchestration multi-conteneurs via docker-compose



🟢 Phase 4 – CI/CD (Week 7 – Optionnel)

\- Mise en place d’une pipeline CI/CD avec GitHub Actions

\- Vérification automatique du backend, du frontend et des Dockerfiles



🚀 Lancement du projet avec Docker





docker compose up --build
Frontend : http://localhost:5173

Backend (Swagger) : http://localhost:8000/docs


🧪 Technologies utilisées



Python, TensorFlow, NumPy



FastAPI



React (Vite)



Docker \& Docker Compose



GitHub Actions (CI/CD)

👩‍💻 Auteurs



Ce projet a été réalisé par :



Msalmi Ines



Semah Yaakoubi



Dans le cadre d’un projet académique de Machine Learning et Business Intelligence.


▶️ How to run the project

This project can be executed either locally (development mode) or using Docker (recommended for deployment).

🔹 Option 1: Run with Docker (Recommended)
Prerequisites

Docker

Docker Compose

Steps

Clone the repository:

git clone https://github.com/MsalmiInes/FashionMNIST-classification-projet-F-d-rateur-BI-.git
cd classification-fashion-mnist

Build and start the containers:

docker compose up --build

Access the application:

Frontend (React):
👉 http://localhost:5173

Backend API (FastAPI):
👉 http://localhost:8000

Swagger UI:
👉 http://localhost:8000/docs

To stop the containers:

docker compose down


🔹 Option 2: Run Locally (Development Mode)
Backend (FastAPI)

Navigate to the backend folder:

cd api

Create a virtual environment (optional but recommended):

python -m venv venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows

Install dependencies:

pip install -r requirements.txt

Start the backend:

uvicorn api.main:app --reload

Backend will be available at:
👉 http://127.0.0.1:8000

Frontend (React)

Navigate to the frontend folder:

cd frontend

Install dependencies:

npm install

Start the development server:

npm run dev

Frontend will be available at:
👉 http://localhost:5173



📌 Remarques



Le dataset FashionMNIST étant déjà équilibré et standardisé, certaines étapes comme le scraping web ou le rééquilibrage par SMOTE n’étaient pas nécessaires. Une approche Deep Learning (CNN) a été privilégiée pour une meilleure performance et une intégration réaliste en production.



