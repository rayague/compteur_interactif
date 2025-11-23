# 🧮 Compteur Partagé en Temps Réel

Application web démontrant la différence entre **Polling** et **WebSocket** pour la synchronisation en temps réel.

## 📋 Description

Cette application permet à plusieurs utilisateurs de partager un compteur en temps réel. Elle implémente deux modes de communication :

- **Mode Polling** : Requêtes HTTP toutes les 5 secondes (latence visible)
- **Mode WebSocket** : Communication bidirectionnelle en temps réel (instantané)

## 🚀 Démarrage rapide

1. **Installer les dépendances** :

```bash
pip install -r requirements.txt
```

2. **Lancer le serveur** :

```bash
start_server.bat
```

Ou manuellement :

```bash
python -m uvicorn main:app --port 5000
```

3. **Ouvrir dans le navigateur** :

```
http://127.0.0.1:5000
```

## 📁 Structure du projet

```
Exercice 4/
├── main.py              # Serveur FastAPI (API REST + WebSocket)
├── static/
│   ├── index.html       # Interface utilisateur
│   ├── polling.js       # Logique du mode Polling
│   └── ws.js           # Logique du mode WebSocket
├── requirements.txt     # Dépendances Python
├── start_server.bat    # Script de démarrage rapide
└── README.md           # Ce fichier
```

## 🎯 Démonstration

Pour observer la différence entre les deux modes :

1. Ouvrir **deux onglets** sur `http://127.0.0.1:5000`
2. Dans l'onglet 1, cliquer sur **[+] WebSocket**
   - ⚡ L'onglet 2 se met à jour **INSTANTANÉMENT**
3. Dans l'onglet 1, cliquer sur **[+] Polling**
   - ⏱️ L'onglet 2 se met à jour **dans les 5 secondes**

## 🔍 Comparaison technique

| Critère | Polling | WebSocket |
|---------|---------|-----------|
| **Latence** | 0-5 secondes | < 100ms |
| **Connexion** | Requêtes répétées | Connexion persistante |
| **Charge serveur** | Élevée | Faible |
| **Temps réel** | ❌ Non | ✅ Oui |
| **Simplicité** | ✅ Simple | ⚠️ Complexe |

## 📝 Fonctionnalités

- ✅ Compteur global partagé entre tous les clients
- ✅ Mode Polling avec intervalle de 5 secondes
- ✅ Mode WebSocket avec broadcast temps réel
- ✅ Reconnexion automatique en cas de déconnexion
- ✅ Interface utilisateur claire et responsive

## 🛠️ Technologies

- **Backend** : FastAPI, Uvicorn, WebSockets
- **Frontend** : HTML5, JavaScript (Vanilla), Tailwind CSS
- **Communication** : REST API + WebSocket Protocol

## 📡 Endpoints API

- `GET /` - Page d'accueil (interface utilisateur)
- `GET /api/counter` - Récupérer la valeur actuelle du compteur
- `POST /api/update` - Modifier le compteur (`{"action": "inc"}` ou `{"action": "dec"}`)
- `WS /ws` - Connexion WebSocket pour les mises à jour en temps réel

## 🤔 Pourquoi le Polling n'est pas idéal ?

Le Polling interroge le serveur périodiquement (ici toutes les 5 secondes) :
- ❌ **Pas instantané** : Les modifications des autres utilisateurs peuvent prendre jusqu'à 5 secondes pour apparaître
- ❌ **Requêtes inutiles** : Le client interroge même quand rien n'a changé
- ❌ **Charge serveur** : Avec beaucoup de clients, le serveur reçoit énormément de requêtes

## ✅ Comment les WebSockets améliorent cela ?

Les WebSockets établissent une connexion persistante :
- ✅ **Temps réel** : Le serveur pousse les mises à jour instantanément (< 100ms)
- ✅ **Efficace** : Pas de requêtes inutiles, seulement quand il y a un changement
- ✅ **Scalable** : Moins de charge serveur avec une connexion ouverte par client

---
**Exercice 4** - Cours Réseaux et Sécurité - LSTI Corsica
