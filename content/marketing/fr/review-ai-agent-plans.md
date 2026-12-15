---
title: Relire les plans d'agents IA, avec commentaires
description: Claude Code, Cursor ou tout agent MCP écrit son plan dans markoto. Votre équipe lit la page mise en forme et la commente, puis l'agent relit les commentaires.
keywords:
  - relire plan agent ia
  - revue de plan claude code
  - revue de plan cursor
  - relecture de spécifications ia
  - mcp revue de documents
# Menu label once reviewed (group + order come from the English page).
navLabel: "Relire les plans d'agents"
updated: '2026-12-14'
reviewed: true
---

# Relire en équipe les plans et les spécifications d'un agent IA

Un agent de code écrit un plan, une spécification ou un document de conception dans un fichier Markdown de votre dépôt. Personne d'autre n'ira le lire là. markoto donne au plan un endroit où on peut le lire : l'agent l'écrit dans un document via MCP, votre équipe le lit sous forme de page mise en forme, commente les phrases qui ne lui conviennent pas, puis l'agent lit ces commentaires et révise le plan.

## La boucle

1. **L'agent écrit le plan.** Par le serveur MCP, il crée un document dont le Markdown forme le corps, et vous donne le lien.
2. **On lit la page.** Le Markdown s'affiche comme une page, avec titres, tableaux, listes de tâches et diagrammes, et non comme du code source. Elle s'ouvre dans le navigateur, sans rien installer.
3. **On commente.** Sélectionnez une phrase, commentez, mentionnez un collègue. Plusieurs relecteurs le font en même temps ; chaque commentaire est ancré au passage qu'il concerne.
4. **L'agent lit les commentaires.** Vous demandez à l'agent de consulter le document ; il lit chaque fil avec la plage de lignes à laquelle il est rattaché, les réponses et son état, résolu ou non.
5. **L'agent révise et répond.** Il réécrit les sections concernées, répond dans le fil et résout les fils qu'il a traités. Vous voyez ses modifications arriver dans le document ouvert, attribuées à votre client MCP, et vous pouvez restaurer la version précédente.

::flow-strip{id="have-a-discussion" frames="07,11"}
---
captions:
  - Un commentaire sur le passage qu'il concerne.
  - Une réponse en dessous, affichée dès son envoi. Dans cette boucle, la réponse peut venir de votre agent.
---
::

## Les outils qu'utilise l'agent

Le serveur MCP de markoto propose les outils suivants pour cette boucle. Ceux que voit votre client dépendent des portées du jeton.

| Étape | Outil | Portée |
|---|---|---|
| Écrire le plan | `create_document` (avec le Markdown comme texte initial), `insert_markdown` | `documents:write` |
| Lire un long plan | `outline`, `read_section`, `view_document` | `documents:read` |
| Lire les retours | `read_comments` : identifiants des fils, plage de lignes, état résolu ou non, contenus et réponses | `documents:read` |
| Réviser | `replace_section`, `edit_lines`, `replace_text`, `move_section` | `documents:write` |
| Répondre | `reply_to_comment`, `resolve_comment`, `create_comment` | `documents:write` |
| Vérifier la mise en page | `view_pages` (images des pages imprimées), `export_document_as_pdf` | `documents:read` |

`replace_section` ne touche que les mots modifiés : les commentaires portant sur du texte que l'agent n'a pas changé restent donc à leur place, et l'outil peut refuser une modification si la section a changé depuis que l'agent l'a lue.

## Connecter votre agent

Dans Claude Code, une seule commande suffit, avec un jeton d'accès personnel créé depuis le menu de votre profil, sous **Intégrations (MCP)** :

```sh
claude mcp add --transport http markoto https://markoto.app/mcp --header "Authorization: Bearer <your-token>"
```

Cursor et les autres clients acceptent la même URL et le même en-tête. La [page du serveur MCP](/fr/mcp-document-server) et la [documentation MCP](/docs/ai/mcp) (en anglais) donnent les détails. Un jeton agit en votre nom, jamais au-delà : il ne peut pas ouvrir un document que vous ne pouvez pas ouvrir.

## À savoir avant de commencer

- **Écrire nécessite un accès en écriture.** Avec le forfait gratuit de markoto.app, le serveur MCP est en lecture seule (100 appels d'outils par jour) : un agent peut lire un document et ses commentaires, mais ni créer le plan ni répondre. L'accès MCP en écriture fera partie des forfaits payants dès leur lancement. Sur une instance auto-hébergée, toute la boucle fonctionne dès aujourd'hui, sans plafond quotidien.
- **L'agent ne reçoit pas de notification.** Le serveur MCP répond à des appels d'outils et n'envoie rien de lui-même. Demandez à l'agent de lire les commentaires une fois la relecture terminée.
- **Les relecteurs doivent avoir le droit de modifier pour commenter.** Partagez le document avec un espace de travail, ou par un lien avec droit de modification. Un lien en lecture seule permet de lire le plan, pas de le commenter.
- **Le modèle de l'agent reste le vôtre.** Il raisonne dans votre client MCP, avec ses propres réglages de confirmation. markoto ne vous demande pas de confirmer chaque appel d'outil.
- **Tout est enregistré.** L'onglet Activité montre ce que votre client MCP a modifié, avec un diff et un bouton Restaurer.

## Pourquoi un document plutôt qu'un fichier

- **Une page que l'on peut relire.** Les tableaux, les listes de tâches, les formules et les diagrammes Mermaid sont dessinés ; la relecture se fait sur la page, pas dans le Markdown brut.
- **Des commentaires sur une phrase.** Les relecteurs discutent d'une ligne précise, et le fil reste attaché quand l'agent réécrit autour.
- **En direct.** Vous voyez les modifications de l'agent arriver, comme celles d'un autre collaborateur.
- **Un historique.** Remettez le plan dans l'état où il était avant la révision de l'agent.
- **Un PDF ou une page web.** Exportez le plan final en PDF, ou publiez-le comme page web en lecture seule.

Pour partir d'une structure, le modèle **Document de conception / RFC** propose un en-tête de statut, des objectifs, des alternatives, des décisions et des risques. Demandez à l'agent de créer le document à partir de ce modèle, avec `create_document` et l'identifiant du modèle.

## Ce que markoto ne fait pas

- **Pas de synchronisation Git.** Le plan vit dans markoto. Une fois qu'il est définitif, téléchargez-le en Markdown et commitez ce fichier.
- **Pas de validation formelle.** Vous pouvez renseigner une ligne de statut dans le document, mais il n'y a pas de circuit d'approbation.
- **Rien n'est poussé vers l'agent.** Il lit les commentaires quand on le lui demande.
- **Jetons d'accès personnels uniquement.** Il n'y a pas de connexion OAuth pour les clients MCP.

## Questions

::faq{json-ld}
---
items:
  - q: Mon agent peut-il lire les commentaires laissés par mon équipe ?
    a: Oui. L'outil read_comments renvoie chaque fil d'un document avec la plage de lignes à laquelle il est ancré, son état (résolu ou non), le contenu des commentaires et les réponses. Il requiert la portée documents:read.
  - q: L'agent peut-il répondre à un commentaire et le résoudre ?
    a: Oui, avec reply_to_comment et resolve_comment, qui requièrent la portée documents:write. Sur markoto.app, le forfait gratuit donne un accès MCP en lecture seule. Pour écrire, il faudra donc un forfait payant, une fois ces forfaits lancés, ou une instance auto-hébergée.
  - q: Quels agents fonctionnent ?
    a: Tout client MCP capable de se connecter en HTTP à un serveur distant avec un en-tête Authorization, par exemple Claude Code, Claude Desktop et Cursor, ou vos propres scripts.
  - q: L'agent est-il averti quand quelqu'un commente ?
    a: Non. Le serveur répond à des appels d'outils et n'envoie aucune notification. Demandez à l'agent de lire les commentaires une fois la relecture terminée.
  - q: Peut-on voir ce que l'agent a modifié ?
    a: Oui. Ses modifications apparaissent en direct chez toutes les personnes qui ont le document ouvert, et l'onglet Activité les attribue à votre client MCP, avec un diff et un bouton Restaurer.
  - q: Y a-t-il une synchronisation avec un dépôt Git ?
    a: Non. markoto n'a pas d'intégration Git. Téléchargez le plan final en Markdown et ajoutez-le vous-même à votre dépôt.
---
::

::cta{title="Donnez à votre agent un endroit où écrire, que l'on peut relire." secondary-label="Serveur MCP pour documents" secondary-to="/fr/mcp-document-server"}
Inscrivez-vous, créez un jeton sous Intégrations et connectez votre client. Sur une instance auto-hébergée, toute la boucle fonctionne dès aujourd'hui.
::
