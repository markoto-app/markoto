---
title: Serveur MCP pour documents Markdown collaboratifs
description: Connectez Claude Desktop, Cursor ou vos scripts à markoto via MCP. Votre agent lit et modifie des documents Markdown sous les yeux de vos collaborateurs.
keywords:
  - serveur mcp documents
  - serveur mcp markdown
  - mcp server markdown
  - claude desktop document collaboratif
  - cursor mcp markdown
  - édition de documents par agent ia
# Menu label once reviewed (group + order come from the English page).
navLabel: "Serveur MCP pour agents"
updated: '2026-12-15'
reviewed: true
---

# Un serveur MCP pour documents collaboratifs

Le Model Context Protocol (MCP) est le protocole par lequel des applications d'IA comme Claude Desktop, Cursor et Claude Code appellent les outils d'autres services. markoto expose un serveur MCP à l'adresse `https://markoto.app/mcp`. Connectez-y votre agent, et il peut lister, lire et modifier vos documents Markdown, les commenter, changer leur thème et les exporter en PDF, avec les mêmes outils que l'assistant intégré de markoto.

La différence avec un serveur MCP qui travaille sur des fichiers : les documents sont vivants. Quand votre agent en modifie un, toutes les personnes qui l'ont ouvert voient la modification arriver, comme si quelqu'un d'autre tapait, et l'historique l'enregistre comme une modification de votre agent.

## Se connecter en trois étapes

1. **Connectez-vous** à markoto.app (MCP nécessite un compte) et ouvrez le menu de votre profil › **Intégrations (MCP)**.
2. **Créez un jeton.** Donnez-lui un nom (« Claude Desktop sur mon portable ») et cliquez sur **Générer**. Copiez le jeton : il commence par `mkt_` et n'est affiché qu'une seule fois.
3. **Ajoutez le serveur à votre client**, avec l'URL et le jeton dans un en-tête Bearer. La page Intégrations affiche cet extrait avec votre jeton déjà renseigné :

```json
{
  "mcpServers": {
    "markoto": {
      "url": "https://markoto.app/mcp",
      "headers": { "Authorization": "Bearer <your-token>" }
    }
  }
}
```

Dans Claude Code, une seule commande suffit :

```sh
claude mcp add --transport http markoto https://markoto.app/mcp --header "Authorization: Bearer <your-token>"
```

L'emplacement de la configuration varie selon les clients et leurs versions : consultez la documentation MCP de votre client pour savoir comment il ajoute un serveur distant avec un en-tête. La [page MCP de la documentation](/docs/ai/mcp) (en anglais) donne les détails.

## Ce que votre agent peut faire

markoto propose 49 outils. Ceux que voit un client dépendent des portées du jeton ; un nouveau jeton reçoit les quatre.

| Portée | Outils |
|---|---|
| `documents:read` | Lister vos documents, vos dossiers et ceux d'un espace de travail ; chercher dans l'ensemble des documents ; lire un document, son plan ou une seule section, avec les numéros de ligne ; lire les commentaires, le thème, le contexte du projet et le journal d'activité, et chercher dans le journal d'activité ; lister les suggestions ouvertes d'un document ; compter les pages ; voir le rendu des pages et les images ; exporter en Markdown ou en PDF |
| `documents:write` | Créer, dupliquer et déplacer des documents, créer des dossiers ; modifier des documents (insérer, remplacer et modifier des lignes, tout remplacer, et déplacer, permuter, supprimer ou renuméroter des sections), définir le titre, changer le thème, enregistrer un préréglage de thème ; ajouter des commentaires, y répondre, les résoudre et les supprimer ; proposer des modifications sous forme de suggestions, et accepter ou rejeter des suggestions ; générer une image dans un document |
| `knowledge:read` | Chercher dans les fichiers de connaissances des espaces de travail dont vous êtes membre, et les lire |
| `web:fetch` | Chercher sur le web et lire une page web |

Le rendu est ce qu'un simple fichier Markdown ne peut pas offrir à un agent : `view_pages` renvoie des images des pages imprimées, ce qui permet à l'agent de vérifier où un tableau se coupe ou si la page 3 est trop dense, et `export_document_as_pdf` renvoie le fichier final.

Pour utiliser le serveur dans une boucle de relecture, où un agent rédige un plan que votre équipe commente, voir [relire les plans d'agents IA](/fr/review-ai-agent-plans).

## Des modifications visibles et annulables

Votre agent rejoint le document comme un collaborateur distinct. La modification apparaît en direct dans tous les éditeurs ouverts. Le [journal d'activité](/docs/import-export) l'attribue à votre client MCP (« Claude Desktop », « Cursor »), agissant en votre nom, avec un diff, et **Restaurer** remet le document dans l'état où il était auparavant.

::tour-clip{scene="history"}
::

## Limites et sécurité

- **Un jeton agit en votre nom, jamais au-delà.** Il ne peut pas ouvrir un document que vous ne pouvez pas ouvrir, ni modifier un document que vous pouvez seulement lire. Les outils hors des portées du jeton ne sont même pas listés, et chaque appel est vérifié de nouveau.
- **Les jetons sont stockés sous forme d'empreinte (hash).** Révoquez-en un sur la page Intégrations, et il cesse aussitôt de fonctionner. Vous pouvez en avoir jusqu'à 20.
- **Limites de débit.** 120 appels d'outils par minute et par compte, 300 requêtes par minute par adresse réseau et 240 par jeton. Le rendu de pages ou de PDF partage le quota PDF de l'éditeur (10 par minute) ; la génération d'images est limitée à 20 par heure. Jusqu'à 20 connexions ouvertes par compte ; en ouvrir une de plus ferme celle dont la dernière utilisation est la plus ancienne, et le client se reconnecte.
- **Forfait gratuit de markoto.app.** MCP y est en lecture seule : l'agent peut lister vos documents, y faire des recherches et les lire, mais pas les modifier, et le forfait gratuit autorise 100 appels d'outils par jour. L'accès en écriture et les outils dont chaque appel nous coûte de l'argent (recherche web, lecture de pages, rendu, génération d'images) nécessitent un forfait payant (à partir de Pro). Une instance auto-hébergée n'a pas ces limites, sauf si son exploitant en fixe.
- **La recherche web et la lecture de pages** (à partir de Pro sur markoto.app) partagent le quota de l'assistant intégré : par défaut, 30 appels par heure et 100 par jour au maximum par compte, ce que l'exploitant peut modifier. Avec le forfait gratuit de markoto.app, l'assistant intégré en a 20 par jour. Leurs résultats sont résumés du côté de markoto par votre fournisseur de chat (le vôtre, ou le quota mensuel gratuit). La génération d'images nécessite un fournisseur d'images dans vos [réglages du fournisseur d'IA](/docs/ai/provider).
- **Le modèle de votre agent reste le vôtre.** Le raisonnement se déroule dans votre client MCP, avec son propre modèle et ses propres réglages de confirmation. markoto ne vous demande pas de confirmer les appels d'outils du client : c'est votre client qui s'en charge.

## Aussi sur les instances auto-hébergées

Le serveur MCP fait partie de toute instance markoto. Sur une instance [auto-hébergée](/fr/self-hosted-markdown-editor), utilisez l'adresse de votre instance à la place de `markoto.app`, par exemple `https://docs.example.com/mcp`. Les jetons s'y créent de la même manière, sur la page Intégrations de cette instance.

## Ce que le serveur ne fait pas (encore)

- **Jetons d'accès personnels uniquement.** Il n'y a pas de connexion OAuth pour les clients MCP ; vous collez un jeton.
- **Des outils, rien d'autre.** Le serveur répond à des appels d'outils. Il ne propose ni ressources ni prompts MCP, et il n'avertit pas votre agent quand quelqu'un d'autre modifie un document.

## Questions

::faq{json-ld}
---
items:
  - q: Quels clients MCP fonctionnent ?
    a: Tout client capable de se connecter en HTTP à un serveur MCP distant et d'envoyer un en-tête Authorization, par exemple Claude Desktop, Claude Code et Cursor, ou vos propres scripts écrits avec un SDK MCP.
  - q: Le serveur MCP est-il gratuit ?
    a: Oui. Il est inclus dans un compte gratuit sur markoto.app (lecture seule, jusqu'à 100 appels d'outils par jour ; l'accès en écriture est inclus à partir de Pro) et, sans ces limites, dans toute instance auto-hébergée. Le raisonnement de l'agent s'exécute sur le modèle de votre propre client. Seules la recherche web et la lecture de pages sont résumées du côté de markoto (par votre propre fournisseur de chat ou par le quota mensuel gratuit), et la génération d'images utilise le fournisseur d'images défini dans vos réglages.
  - q: Les autres peuvent-ils voir ce que fait mon agent ?
    a: Oui. Toute personne qui a le document ouvert voit les modifications de l'agent arriver en direct, et le journal d'activité les attribue à votre client MCP, agissant en votre nom.
  - q: L'agent peut-il lire des documents auxquels je n'ai pas accès ?
    a: Non. Un jeton dispose au plus de vos propres droits d'accès, restreints encore par ses portées.
  - q: Que se passe-t-il si un jeton fuite ?
    a: Révoquez-le sur la page Intégrations, et il cesse immédiatement de fonctionner. markoto ne stocke qu'une empreinte du jeton, qui ne peut donc pas non plus être relu de notre côté.
  - q: Faut-il un compte ?
    a: Oui. Les jetons appartiennent à un compte. Le serveur MCP n'est donc pas accessible aux visiteurs anonymes.
---
::

::cta{title="Donnez à votre agent un document où écrire." secondary-label="Lire la documentation MCP (en anglais)" secondary-to="/docs/ai/mcp"}
Inscrivez-vous gratuitement, créez un jeton sous Intégrations et connectez votre client. Commencez par un de vos propres documents.
::
