---
title: Éditeur Markdown collaboratif auto-hébergé
description: Installez markoto sur votre serveur Linux avec Docker Compose et un seul script. Composants, RAM et disque, connexion OIDC, vos modèles d'IA, sauvegardes.
keywords:
  - éditeur markdown auto-hébergé
  - markdown editor self-hosted
  - éditeur collaboratif auto-hébergé
  - alternative hackmd auto-hébergée
  - éditeur markdown docker
  - souveraineté numérique
updated: '2026-12-14'
reviewed: true
---

# Un éditeur Markdown auto-hébergé

markoto tourne sur votre propre serveur Linux, avec Docker Compose. Une instance auto-hébergée exécute le même code et les mêmes images que markoto.app : coédition en direct, aperçu en pages et export PDF, commentaires et historique, espaces de travail, base de connaissances, serveur MCP et assistant IA branché sur les fournisseurs de votre choix. Un seul script l'installe. Et si la souveraineté numérique compte pour vous : l'instance, c'est vous qui l'exploitez, sur votre propre infrastructure.

```sh
git clone https://github.com/markoto-app/markoto.git markoto
cd markoto
./install.sh
```

L'installateur demande un domaine (HTTPS avec Let's Encrypt) ou un port pour du HTTP simple, les adresses e-mail des administrateurs de l'instance et, si vous le souhaitez, les clés de connexion et d'IA. Il génère tous les secrets, écrit la configuration, démarre l'ensemble et attend que l'application réponde correctement. Vous pouvez le relancer sans risque : il conserve vos secrets.

## Ce qu'il vous faut

- Un serveur Linux avec Docker Engine et le **plugin Compose en version 5.0 ou ultérieure**. Les versions plus anciennes de Compose rejettent les fichiers Compose.
- **Environ 6 Go de RAM** pour une petite instance, et 15 Go de disque pour les images, plus vos données.
- Pour HTTPS : un domaine qui pointe vers le serveur, et les ports 80 et 443 ouverts. Sans domaine, markoto fonctionne en HTTP simple sur le port de votre choix, pour un réseau local ou derrière votre propre reverse proxy.

## Ce qui tourne

markoto est plus lourd qu'un éditeur qui tient dans un seul conteneur. L'ensemble compte un conteneur par tâche :

- **app** : l'application web et l'API
- **sync** : la collaboration en temps réel, par WebSocket
- **renderer** : un Chromium sans interface, qui produit les PDF
- **markitdown** : la conversion des fichiers Word, PDF, PowerPoint, Excel, HTML et EPUB importés
- **postgres** et **valkey** : les données, l'historique des documents, les limites de débit et les verrous
- **seaweedfs** : un stockage compatible S3 pour les images et les sauvegardes
- **litellm** : la passerelle vers vos fournisseurs d'IA
- **traefik**, avec un proxy en lecture seule du socket Docker : le seul port publié
- **backup** : une sauvegarde quotidienne chiffrée de la base, plus deux conteneurs d'initialisation qui ne s'exécutent qu'une fois

Tous les conteneurs s'exécutent sans capacités Linux, et la plupart avec un utilisateur non root sur un système de fichiers en lecture seule. L'aperçu et l'export PDF n'ont pas besoin d'accès à Internet : les scripts, les styles et les polices sont servis par l'instance elle-même, qui fonctionne donc sur un réseau isolé.

## Connexion

Les utilisateurs se connectent par **votre propre fournisseur OpenID Connect**, par exemple Authentik, Keycloak, Authelia, Pocket ID, Zitadel ou Dex, et/ou par GitHub et Google. Sans aucun d'entre eux, l'instance ne fonctionne qu'en mode anonyme : on peut y créer, partager et exporter des documents, mais personne n'y est propriétaire de documents, et ni les espaces de travail ni l'IA ne sont disponibles.

## L'IA à vos conditions

Toute l'IA est facultative. Chaque utilisateur peut connecter son propre fournisseur compatible OpenAI pour le chat, les images et la saisie vocale. En tant qu'exploitant, vous pouvez définir des valeurs par défaut pour l'instance, y compris un modèle local via Ollama. Rien n'est envoyé à un fournisseur d'IA tant que personne n'utilise une fonctionnalité d'IA. La base de connaissances a besoin d'un fournisseur d'embeddings (Mistral par défaut, ou n'importe quel autre, y compris local).

::tour-clip{scene="yours"}
::

## Sauvegardes et mises à jour

Le conteneur de sauvegarde exporte la base une fois par jour, chiffre l'export et conserve les 14 copies les plus récentes. Par défaut, elles se trouvent dans le stockage de l'instance, sur le même disque que les données : copiez-les donc ailleurs, ou dirigez-les vers un autre bucket S3. `./install.sh upgrade` récupère la nouvelle version et redémarre l'ensemble ; les migrations de base de données s'exécutent au démarrage et ne peuvent pas être annulées : faites donc une sauvegarde au préalable.

## La licence

markoto est **source-available** (code source consultable), sous la Functional Source License (FSL-1.1-ALv2). Vous pouvez l'utiliser, le modifier et le redistribuer à toute fin, sauf pour un produit ou un service commercial concurrent. La licence cite parmi les usages autorisés l'usage interne à votre organisation, l'enseignement non commercial et la recherche non commerciale. Chaque version passe sous licence Apache-2.0 deux ans après sa publication. La FSL n'est pas une licence open source approuvée par l'OSI.

## Ce que vous n'aurez pas

- **Pas une installation légère.** Si vous voulez un petit serveur de notes sur une petite machine, un éditeur plus léger comme HedgeDoc conviendra peut-être mieux. Voir [markoto face à HedgeDoc](/fr/compare/hedgedoc).
- **Une seule machine.** La configuration prise en charge est Docker Compose sur un hôte unique. Il n'y a pas de chart Kubernetes.
- **L'exploitant, c'est vous.** Les sauvegardes, les mises à jour et les pages légales de votre instance sont de votre ressort.

## Questions

::faq{json-ld}
---
items:
  - q: L'auto-hébergement est-il gratuit ?
    a: Oui, pour tout usage autre qu'un service commercial concurrent. Une instance auto-hébergée ne comporte ni forfaits ni paiements, et c'est vous qui fixez les limites.
  - q: markoto est-il open source ?
    a: Non. Son code source est consultable (source-available), sous la Functional Source License. Vous avez accès au code source, et chaque version passe sous Apache-2.0 au bout de deux ans, mais la FSL n'est pas une licence open source approuvée par l'OSI.
  - q: De combien de RAM a-t-il besoin ?
    a: Environ 6 Go pour une petite instance, plus 15 Go de disque pour les images et vos données.
  - q: Quelle version de Docker Compose faut-il ?
    a: Le plugin Compose en version 5.0 ou ultérieure. Les versions plus anciennes rejettent les fichiers Compose.
  - q: Puis-je utiliser l'authentification unique (SSO) de mon entreprise ?
    a: Oui, par OpenID Connect, par exemple avec Keycloak, Authentik, Authelia ou Zitadel. La connexion par GitHub et par Google est également prise en charge.
  - q: Peut-il fonctionner sans accès à Internet ?
    a: L'écriture, la collaboration, l'aperçu et l'export PDF fonctionnent sur un réseau isolé. Seuls la connexion par GitHub ou Google, les fournisseurs d'IA externes et les e-mails ont besoin d'un accès extérieur.
---
::

::cta{title="Installez markoto sur votre serveur." label="Lire le guide d'installation (en anglais)" to="/docs/self-hosting" secondary-label="Voir les tarifs" secondary-to="/fr/pricing"}
Le guide couvre les prérequis, la configuration, les sauvegardes, les mises à jour et le dépannage.
::
