/**
 * 🤖 Agent Manus pour Linear
 * Créé pour Baptiste - MyWai
 * 
 * Cet agent connecte Linear à Manus AI pour automatiser
 * les tâches de communication et marketing.
 */

const express = require('express');
const crypto = require('crypto');

const app = express();
app.use(express.json());

// ============================================
// 📝 CONFIGURATION - À remplir dans Railway
// ============================================
const config = {
  // Clé API Manus (à mettre dans les variables d'environnement Railway)
  MANUS_API_KEY: process.env.MANUS_API_KEY,
  
  // Token Linear (à mettre dans les variables d'environnement Railway)
  LINEAR_API_KEY: process.env.LINEAR_API_KEY,
  
  // Secret webhook Linear pour vérifier les requêtes
  LINEAR_WEBHOOK_SECRET: process.env.LINEAR_WEBHOOK_SECRET,
  
  // Port du serveur
  PORT: process.env.PORT || 3000
};

// ============================================
// 🔗 API MANUS - Création de tâches
// ============================================
async function createManusTask(prompt) {
  console.log('📤 Envoi de la tâche à Manus...');
  
  const response = await fetch('https://api.manus.ai/v1/tasks', {
    method: 'POST',
    headers: {
      'API_KEY': config.MANUS_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      prompt: prompt,
      agentProfile: 'manus-1.5'  // Meilleure qualité
    })
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Erreur Manus: ${error}`);
  }

  const data = await response.json();
  console.log('✅ Tâche Manus créée:', data.task_id);
  return data;
}

// ============================================
// 🔗 API LINEAR - Poster un commentaire
// ============================================
async function postLinearComment(issueId, body) {
  console.log('💬 Ajout du commentaire sur Linear...');
  
  const query = `
    mutation CommentCreate($input: CommentCreateInput!) {
      commentCreate(input: $input) {
        success
        comment {
          id
        }
      }
    }
  `;

  const response = await fetch('https://api.linear.app/graphql', {
    method: 'POST',
    headers: {
      'Authorization': config.LINEAR_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      query,
      variables: {
        input: {
          issueId: issueId,
          body: body
        }
      }
    })
  });

  const data = await response.json();
  console.log('✅ Commentaire posté sur Linear');
  return data;
}

// ============================================
// 🔗 API LINEAR - Mettre à jour le statut
// ============================================
async function updateIssueState(issueId, stateId) {
  const query = `
    mutation IssueUpdate($id: String!, $input: IssueUpdateInput!) {
      issueUpdate(id: $id, input: $input) {
        success
      }
    }
  `;

  const response = await fetch('https://api.linear.app/graphql', {
    method: 'POST',
    headers: {
      'Authorization': config.LINEAR_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      query,
      variables: {
        id: issueId,
        input: { stateId }
      }
    })
  });

  return response.json();
}

// ============================================
// 🎯 WEBHOOK LINEAR - Point d'entrée principal
// ============================================
app.post('/webhook/linear', async (req, res) => {
  try {
    console.log('\n🔔 Webhook Linear reçu');
    
    const { action, type, data } = req.body;
    
    // Vérifier que c'est une délégation d'issue à notre agent
    if (type === 'Issue' && action === 'update') {
      const issue = data;
      
      console.log(`📋 Issue: ${issue.title}`);
      console.log(`👤 Délégué à: ${issue.assignee?.name || 'personne'}`);
      
      // Construire le prompt pour Manus
      const prompt = `
Tu es un expert en communication et marketing pour MyWai, un service de biographies personnalisées.

TÂCHE À RÉALISER:
${issue.title}

DESCRIPTION:
${issue.description || 'Pas de description fournie'}

INSTRUCTIONS:
- Réponds de manière professionnelle et créative
- Adapte le ton au contexte (LinkedIn, blog, email, etc.)
- Si c'est du contenu marketing, utilise des techniques de copywriting efficaces
- Fournis un contenu prêt à l'emploi

FORMAT DE RÉPONSE:
Fournis directement le contenu demandé, bien formaté et prêt à être utilisé.
      `.trim();

      // Envoyer à Manus
      const manusTask = await createManusTask(prompt);
      
      // Poster un commentaire avec le lien vers la tâche Manus
      const commentBody = `
🤖 **Agent Manus activé !**

J'ai reçu cette tâche et je travaille dessus.

📎 **Suivre ma progression:** [Voir sur Manus](${manusTask.task_url})

⏳ Je posterai le résultat ici dès que j'aurai terminé.
      `.trim();

      await postLinearComment(issue.id, commentBody);
      
      console.log('✅ Traitement terminé avec succès');
    }
    
    res.status(200).json({ success: true });
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// 🎯 WEBHOOK MANUS - Recevoir les résultats
// ============================================
app.post('/webhook/manus', async (req, res) => {
  try {
    console.log('\n🔔 Webhook Manus reçu');
    
    const { task_id, status, result, linear_issue_id } = req.body;
    
    if (status === 'completed' && linear_issue_id) {
      // Poster le résultat sur Linear
      const commentBody = `
🎉 **Tâche terminée !**

Voici le résultat:

---

${result}

---

✅ Généré par Manus AI
      `.trim();

      await postLinearComment(linear_issue_id, commentBody);
    }
    
    res.status(200).json({ success: true });
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// 🏠 Page d'accueil
// ============================================
app.get('/', (req, res) => {
  res.json({
    name: '🤖 Agent Manus pour Linear',
    status: 'actif',
    owner: 'Baptiste - MyWai',
    endpoints: {
      linear_webhook: '/webhook/linear',
      manus_webhook: '/webhook/manus'
    }
  });
});

// ============================================
// 🚀 Démarrage du serveur
// ============================================
app.listen(config.PORT, () => {
  console.log(`
╔═══════════════════════════════════════════╗
║  🤖 Agent Manus pour Linear               ║
║  ──────────────────────────────────────── ║
║  Serveur démarré sur le port ${config.PORT}         ║
║  Prêt à recevoir des tâches !             ║
╚═══════════════════════════════════════════╝
  `);
});
