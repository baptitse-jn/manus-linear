# 🤖 Agent Manus pour Linear

## Guide d'installation pas à pas (sans code !)

Ce guide te permettra de déployer ton agent en **15 minutes** sans écrire une seule ligne de code.

---

## 📋 Ce dont tu as besoin

1. ✅ Ta clé API Manus (tu l'as déjà)
2. ⬜ Un compte GitHub (gratuit)
3. ⬜ Un compte Railway (gratuit)
4. ⬜ Une application Linear (on va la créer ensemble)

---

## Étape 1 : Créer un compte GitHub

1. Va sur [github.com](https://github.com)
2. Clique sur **Sign up**
3. Crée ton compte avec ton email

---

## Étape 2 : Créer le repository GitHub

1. Une fois connecté sur GitHub, clique sur le bouton **+** en haut à droite
2. Clique sur **New repository**
3. Remplis :
   - **Repository name** : `manus-linear-agent`
   - **Description** : `Agent Manus pour Linear - MyWai`
   - Coche **Private** (pour garder ça privé)
4. Clique sur **Create repository**

### Ajouter les fichiers

1. Sur la page du repository, clique sur **creating a new file**
2. Dans "Name your file", tape : `index.js`
3. Copie-colle tout le contenu du fichier `index.js` que je t'ai créé
4. Clique sur **Commit new file**

5. Répète pour `package.json` :
   - Clique sur **Add file** > **Create new file**
   - Nom : `package.json`
   - Copie-colle le contenu
   - **Commit new file**

---

## Étape 3 : Déployer sur Railway

Railway va héberger ton agent gratuitement.

1. Va sur [railway.app](https://railway.app)
2. Clique sur **Login** puis **Login with GitHub**
3. Autorise Railway à accéder à ton GitHub

### Créer le projet

1. Clique sur **New Project**
2. Clique sur **Deploy from GitHub repo**
3. Sélectionne ton repository `manus-linear-agent`
4. Railway va automatiquement détecter et déployer ton projet !

### Configurer les variables d'environnement

1. Dans ton projet Railway, clique sur ton service
2. Va dans l'onglet **Variables**
3. Ajoute ces 3 variables (clique sur **+ New Variable** pour chaque) :

| Variable | Valeur |
|----------|--------|
| `MANUS_API_KEY` | `sk-_eB4mDSWgdzYLCSj6vx7leKU2JDtrnPip00bk86Tnh8plGU92yOvduHO5EEF4cr68h3Ki1Cnw_wSob4VFKSMab_xyIyW` |
| `LINEAR_API_KEY` | (on va la récupérer à l'étape suivante) |
| `LINEAR_WEBHOOK_SECRET` | (on va la récupérer à l'étape suivante) |

### Récupérer l'URL de ton agent

1. Dans Railway, clique sur **Settings**
2. Sous **Domains**, clique sur **Generate Domain**
3. Note ton URL (exemple : `manus-linear-agent-xxx.up.railway.app`)

---

## Étape 4 : Configurer Linear

### Créer une application Linear

1. Va sur [linear.app/settings/api](https://linear.app/settings/api)
2. Clique sur **Create new OAuth application**
3. Remplis :
   - **Application name** : `Manus Marketing`
   - **Application icon** : Choisis une icône sympa
   - **Redirect URL** : `https://TON-URL-RAILWAY.up.railway.app/callback`
   - **Webhook URL** : `https://TON-URL-RAILWAY.up.railway.app/webhook/linear`

4. Active les webhooks :
   - Coche **Agent session events**
   - Coche **Issue events**

5. Sélectionne les scopes :
   - `app:assignable`
   - `app:mentionable`
   - `issues:write`
   - `comments:write`

6. Clique sur **Create**

### Récupérer les clés

1. Copie le **Client ID** et le **Client Secret**
2. Génère un **Personal API Key** dans [linear.app/settings/api](https://linear.app/settings/api)
3. Retourne dans Railway et ajoute :
   - `LINEAR_API_KEY` = ton Personal API Key

---

## Étape 5 : Installer l'agent dans ton workspace Linear

1. Ouvre cette URL dans ton navigateur (remplace les XXX par tes vraies valeurs) :

```
https://linear.app/oauth/authorize?client_id=TON_CLIENT_ID&redirect_uri=https://TON-URL-RAILWAY.up.railway.app/callback&response_type=code&scope=app:assignable,app:mentionable,issues:write,comments:write&actor=app
```

2. Clique sur **Autoriser**
3. Choisis les équipes qui auront accès à l'agent

---

## 🎉 C'est prêt !

### Comment utiliser ton agent

1. Crée une issue dans Linear avec un titre clair :
   - ✅ "Rédiger un post LinkedIn sur les biographies personnalisées"
   - ✅ "Créer un email de prospection pour MyWai"
   - ✅ "Écrire un article de blog sur l'importance de laisser une trace"

2. Dans l'issue, clique sur le champ **Delegate** et sélectionne **Manus Marketing**

3. L'agent va :
   - Poster un commentaire pour confirmer qu'il a reçu la tâche
   - Envoyer la tâche à Manus AI
   - Poster le résultat en commentaire quand c'est terminé

---

## 🔧 Dépannage

### L'agent ne répond pas ?
- Vérifie que ton service Railway est bien "Running" (vert)
- Vérifie les logs dans Railway (onglet **Deployments** > **View logs**)

### Erreur "Unauthorized" ?
- Vérifie que ta clé API Linear est correcte
- Vérifie que ta clé API Manus est correcte

### Besoin d'aide ?
Contacte-moi et on règle ça ensemble !

---

## 📊 Coûts

- **Railway** : Gratuit jusqu'à 500 heures/mois (largement suffisant)
- **Linear** : Ton abonnement actuel
- **Manus** : Selon ton plan (300 crédits gratuits/jour)

---

Créé avec ❤️ pour Baptiste - MyWai
