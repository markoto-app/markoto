---
title: Éditeur Markdown hébergé dans l'UE, en France
description: markoto.app stocke vos documents en France, utilise des fournisseurs d'IA établis dans l'UE et ne dépose que des cookies essentiels. RGPD, auto-hébergement.
keywords:
  - éditeur markdown rgpd
  - éditeur markdown hébergé en europe
  - éditeur markdown hébergé en france
  - souveraineté numérique
  - alternatives européennes
  - alternative google docs
  - éditeur collaboratif rgpd
# Menu label once reviewed (group + order come from the English page).
navLabel: "Hébergé dans l'UE"
updated: '2026-12-15'
# Legal facts follow the English page and content/legal/privacy/fr.md.
reviewed: true
---

# Un éditeur Markdown hébergé dans l'UE, en France

markoto est un éditeur Markdown collaboratif exploité par une entreprise suisse. Sur markoto.app, vos documents, vos images et les sauvegardes sont stockés dans l'UE (en France), et les fonctionnalités d'IA font appel à des fournisseurs établis dans l'UE. Si la souveraineté numérique compte pour vous, ou si vous cherchez une alternative à Google Docs hébergée dans l'UE, cette page indique où vont les données et ce que nous ne prétendons pas, pour que vous puissiez la confronter à vos propres exigences. Le texte qui fait foi est la [politique de confidentialité](/legal/privacy) ; en cas de divergence entre cette page et la politique, c'est la politique qui s'applique.

## Qui exploite markoto

markoto.app est exploité par **LatentSpace Labs GmbH**, à Zurich (Suisse). La politique de confidentialité est rédigée à la fois pour la loi fédérale suisse sur la protection des données (LPD) et pour le règlement général sur la protection des données de l'UE (RGPD). La Suisse et l'UE reconnaissent mutuellement que l'autre offre un niveau de protection adéquat : les données peuvent donc circuler entre les deux sans garanties supplémentaires.

## Où vos données sont stockées

- **Documents, commentaires, historique et données de compte** : dans une base PostgreSQL managée d'OVHcloud, en France.
- **Images et sauvegardes quotidiennes de la base** : dans le stockage objet d'OVHcloud, en France. Les sauvegardes sont chiffrées et conservées environ 30 jours.
- **Fichiers de connaissances** que vous téléversez dans un espace de travail : ils sont convertis en texte sur nos propres serveurs, puis le fichier d'origine est supprimé. Seuls le texte et son index de recherche sont conservés.

## Qui d'autre reçoit des données

Voici les prestataires (sous-traitants ultérieurs) auxquels markoto.app fait appel aujourd'hui, tirés de la même liste que la [page des sous-traitants ultérieurs](/legal/sub-processors) :

::sub-processors
::

En résumé : le stockage et tous les fournisseurs d'IA se trouvent dans l'UE. Les prestataires établis aux États-Unis n'interviennent que pour des tâches bien délimitées :

- **Google et GitHub**, uniquement si vous choisissez de vous connecter avec eux. markoto lit votre nom, votre adresse e-mail vérifiée et l'identifiant de votre compte, et rien d'autre dans ces comptes.
- **Resend** achemine les quelques e-mails que markoto envoie (par exemple les invitations et les confirmations de suppression de compte).
- **Stripe** gère les forfaits payants : il conserve les enregistrements d'abonnement et de paiement, et pour l'achat lui-même, c'est Link (une société du groupe Stripe) qui est le vendeur. markoto ne voit pas les données de votre carte.
- **Google Ads** reçoit l'identifiant de clic publicitaire décrit plus bas, sous « Pas de cookies de pistage », et uniquement si la mesure des conversions publicitaires est activée.
- **Sentry** reçoit les rapports d'erreurs. Ils sont stockés dans la région UE de Sentry (Francfort) ; la société américaine peut y accéder pour l'assistance et l'exploitation.

Ces transferts reposent sur le Data Privacy Framework UE-États-Unis et Suisse-États-Unis, avec les clauses contractuelles types à titre subsidiaire, comme le décrit la politique de confidentialité.

## Fonctionnalités d'IA

L'assistant d'écriture, la saisie vocale, la recherche web, la lecture de pages web et la génération d'images passent tous par la passerelle d'IA de markoto, vers des fournisseurs établis dans l'UE : Mistral AI (France ; centres de données dans l'UE et dans les pays de l'AELE) pour le texte, la voix et la recherche dans la base de connaissances, Staan (France) pour la recherche web et la lecture de pages web, et Black Forest Labs pour les images (région limitée à l'UE).

- **Rien n'est envoyé à un fournisseur d'IA tant que vous n'utilisez pas une fonctionnalité d'IA.** L'IA nécessite un compte ; les visiteurs anonymes ne peuvent pas s'en servir.
- **Pas d'entraînement sur vos contenus.** markoto n'entraîne pas de modèles. Staan déclare ne pas entraîner de modèles sur les données des requêtes ; auprès de Mistral AI et de Black Forest Labs, markoto a refusé l'entraînement (opt-out).
- **Votre propre fournisseur, votre choix.** Si vous connectez votre propre fournisseur d'IA dans Réglages › Fournisseur d'IA, vos requêtes d'IA lui sont envoyées dans le cadre de votre propre contrat avec lui. Il n'est alors pas un sous-traitant ultérieur de markoto, et le lieu du traitement dépend du fournisseur que vous choisissez.
- **Les prompts et les appels d'outils** sont conservés 90 jours pour la détection des abus, puis supprimés.

::flow-strip{id="use-your-own-ai-provider" frames="06" caption="Réglages › Fournisseur d'IA : l'assistant d'écriture connecté à un fournisseur de votre choix."}
::

## Pas de cookies de pistage

markoto.app n'utilise que le stockage strictement nécessaire au fonctionnement du service : la session de connexion, votre langue et quelques clés pour les documents anonymes. Les visites des pages publiques, comme celle-ci, sont comptées par un outil de statistiques que nous exploitons nous-mêmes, sans cookies et sans rien stocker sur votre appareil ; les documents ne sont jamais comptés. Il n'y a ni enregistrement de sessions, ni publicité dans le produit, ni pistage intersites : il n'y a donc pas de bandeau de cookies.

Si l'exploitant a activé la mesure des conversions publicitaires pour les annonces Google de markoto, une visite qui arrive par l'une de ces annonces et aboutit à la création d'un compte ou à la création d'un premier document est enregistrée sur notre serveur avec l'identifiant de clic de l'annonce, puis transmise à Google Ads (sans nom, sans adresse e-mail et sans adresse IP), pendant 90 jours au plus. Cette mesure repose sur notre intérêt légitime et non sur le consentement ; aucun script ni cookie Google n'est chargé, rien n'est stocké sur votre appareil, et les navigateurs qui envoient un signal Global Privacy Control ou Do Not Track en sont exclus. Elle reste désactivée tant que l'exploitant ne l'active pas. La politique de confidentialité liste chaque cookie et chaque clé de stockage, et explique les statistiques et la mesure publicitaire.

Les documents ne sont pas indexés par les moteurs de recherche : chaque page de document envoie une instruction `noindex`. Un lien peut néanmoins être transmis à d'autres ; considérez donc un lien partagé comme public.

## Pour les écoles, les équipes et les entreprises

- **Accord de traitement des données.** Quand vous créez un espace de travail, markoto agit comme votre sous-traitant pour les contenus que votre équipe y dépose, dans le cadre de l'[accord de traitement des données](/legal/dpa). Vous l'acceptez en créant votre premier espace de travail.
- **Export.** Chaque utilisateur peut télécharger depuis son profil une archive ZIP de tout ce que markoto conserve à son sujet (documents en Markdown, commentaires, réglages, journaux).
- **Suppression.** La suppression d'un compte prend effet après un délai de grâce de 30 jours, pendant lequel vous pouvez l'annuler. Ensuite, les documents, les espaces de travail dont vous êtes le seul membre et les données d'IA sont supprimés, et vos commentaires sur les documents d'autres personnes sont anonymisés.
- **Les nouveaux sous-traitants ultérieurs** sont annoncés aux propriétaires d'espaces de travail au moins 30 jours à l'avance.

::flow-strip{id="data-export" frames="06" caption="L'export de données sur la page de profil : l'archive est prête à être téléchargée."}
::

## Ce que markoto ne prétend pas

- **Pas de certification.** Il n'existe pas de « certificat RGPD » pour un produit, et markoto ne détient aucune certification de sécurité en propre (ni ISO 27001, ni SOC 2). Le fournisseur de stockage publie ses propres certifications.
- **Pas de chiffrement de bout en bout.** Les serveurs de markoto peuvent lire vos documents ; ils en ont besoin pour afficher les pages, produire les PDF et faire fonctionner l'IA. Les données sont chiffrées en transit et au repos. Si le serveur ne doit pas pouvoir lire vos contenus, tournez-vous vers un outil chiffré de bout en bout.
- **Pas un avis juridique.** C'est à vous, ou à votre délégué à la protection des données, de décider si markoto répond aux obligations de votre organisation. La politique de confidentialité, l'accord de traitement des données et la liste des sous-traitants ultérieurs sont là pour rendre cette vérification possible.

## La maîtrise complète : l'héberger vous-même

Si vos données ne doivent pas quitter votre propre infrastructure, [hébergez markoto vous-même](/fr/self-hosted-markdown-editor). Une instance auto-hébergée fait tourner le même code que markoto.app, avec Docker Compose sur votre propre serveur, une connexion par votre propre fournisseur d'identité (OpenID Connect) et une IA limitée aux fournisseurs que vous configurez, modèles locaux compris. L'aperçu et l'export PDF ne chargent rien depuis des tiers : une instance fonctionne donc sur un réseau isolé. Sur votre propre instance, vous êtes l'exploitant et le responsable du traitement ; les prestataires de markoto.app n'interviennent pas.

## Questions

::faq{json-ld}
---
items:
  - q: Où mes documents sont-ils stockés ?
    a: Sur markoto.app, chez OVHcloud en France, dans une base PostgreSQL managée. Les images et les sauvegardes quotidiennes chiffrées se trouvent dans le stockage objet d'OVHcloud, également en France.
  - q: markoto est-il conforme au RGPD ?
    a: markoto.app est exploité de manière à respecter le RGPD et la LPD suisse, et la politique de confidentialité explique comment. Il n'existe pas de certification RGPD officielle pour les produits, et markoto n'en revendique donc aucune. Confrontez la politique de confidentialité, l'accord de traitement des données et la liste des sous-traitants ultérieurs à vos propres exigences.
  - q: Des entreprises américaines reçoivent-elles mes documents ?
    a: Non. Les documents sont stockés dans l'UE et les fournisseurs d'IA sont établis dans l'UE. Des prestataires américains interviennent pour la connexion avec Google ou GitHub (si vous la choisissez), pour les paiements et les enregistrements d'abonnement des forfaits payants (Stripe, avec Link comme vendeur), pour les e-mails transactionnels et pour les rapports d'erreurs.
  - q: markoto utilise-t-il mes documents pour entraîner une IA ?
    a: Non. markoto n'entraîne pas de modèles, et a refusé l'entraînement auprès des fournisseurs d'IA qui proposent cette option.
  - q: Existe-t-il un accord de traitement des données ?
    a: Oui, pour les propriétaires d'espaces de travail. markoto agit comme sous-traitant pour les contenus de votre espace de travail dans le cadre de son accord de traitement des données, que vous acceptez en créant un espace de travail.
  - q: markoto est-il chiffré de bout en bout ?
    a: Non. Le serveur doit lire les documents pour afficher les pages et produire les PDF. Les données sont chiffrées en transit et au repos.
  - q: Puis-je héberger markoto moi-même ?
    a: Oui. markoto est source-available (code source consultable) et s'installe sur votre propre serveur Linux avec Docker Compose. Aucune donnée ne passe alors par markoto.app.
---
::

::cta{title="Écrivez dans un éditeur hébergé dans l'UE." secondary-label="Lire la politique de confidentialité" secondary-to="/legal/privacy"}
Gratuit sur markoto.app, sans inscription pour commencer un document.
::
