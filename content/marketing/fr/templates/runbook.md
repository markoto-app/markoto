---
title: Modèle de runbook d'astreinte en Markdown
description: Un modèle de runbook en Markdown, avec niveaux de gravité, une procédure par alerte, contacts d'escalade et aide-mémoire. Sections numérotées, PDF à imprimer.
keywords:
  - modèle runbook
  - runbook d'astreinte
  - modèle procédure d'astreinte
  - runbook markdown
  - on-call runbook template
# Menu label once reviewed (group + order come from the English page).
navLabel: "Modèle de runbook"
updated: '2026-12-14'
reviewed: true
---

# Modèle de runbook d'astreinte en Markdown

Un runbook se lit à trois heures du matin, par quelqu'un qui ne l'a pas écrit. Ce modèle est conçu pour ce lecteur : d'abord les niveaux de gravité, puis une procédure par alerte, nommée comme la nomme l'outil d'astreinte, avec les commandes dans des blocs de code, puis les contacts d'escalade et un aide-mémoire des tableaux de bord et des commandes.

Voici un court runbook pour un service fictif. Le thème numérote les sections : « voir 3.1 » se comprend donc sans ambiguïté pendant un appel.

::try-it{theme="runbook" height="760"}
---
source: |
  # Runbook du service de paiement

  # Comment utiliser ce runbook

  Pour l'ingénieur d'astreinte sur le service de paiement. Trouvez sous Procédures l'alerte qui vous a réveillé et suivez les étapes dans l'ordre.

  > [!IMPORTANT]
  > Si des clients sont touchés et que vous n'avez pas trouvé la cause au bout de 15 minutes, déclarez un incident et appelez le responsable d'incident.

  # Niveaux de gravité

  | Niveau | Définition | Réponse |
  |---|---|---|
  | SEV-1 | Les clients ne peuvent pas payer | Appeler le responsable d'incident |
  | SEV-2 | Paiements lents ou en échec partiel | Corriger dans l'heure |

  # Procédures

  ## CheckoutErrorRateHigh

  **Alerte :** plus de 2 % des requêtes de paiement échouent pendant 5 minutes.

  1. Repérez le composant en échec sur le tableau de bord.
  2. Examinez le déploiement le plus récent :
     ```bash
     kubectl rollout history deployment/checkout
     ```
  3. Si le déploiement est en cause, annulez-le.
  4. Vérifiez que l'alerte disparaît en quelques minutes. Sinon, escaladez.

  > [!WARNING]
  > Ne redémarrez pas les workers de paiement tant que des commandes sont en cours.

  # Escalade

  | Domaine | Premier contact | Horaires |
  |---|---|---|
  | Responsable d'incident | Manager d'astreinte | 24 h/24, 7 j/7 |
  | Paiements | Responsable de l'équipe paiements | 8 h - 18 h |
---
::

::page-shots{caption="La première page du modèle de runbook : le bloc de titre avec les services, l'équipe et la date, puis la première section."}
---
pages:
  - src: /template-thumbs/runbook.webp
    alt: Première page du modèle de runbook, avec un bloc de titre qui liste les services couverts et une première section numérotée.
---
::

::cta{title="Commencez votre runbook avec ce modèle." label="Utiliser ce modèle" template="runbook" secondary-label="Tous les modèles" secondary-to="/fr/templates"}
Ouvre la fenêtre de création de document avec le modèle Runbook d'astreinte sélectionné : le texte et le thème Runbook d'astreinte, réunis. Chaque rubrique commence par une courte consigne.
::

## Ce qu'il contient

- **Bloc de titre.** Le titre, les services couverts, l'équipe responsable et la date. La date figure sur chaque page, car un document imprimé se périme.
- **Comment utiliser ce runbook.** À qui il s'adresse et comment une procédure est construite, avec un encart d'avertissement sur le moment où déclarer un incident.
- **Avant votre astreinte.** Une liste de contrôle pour la passation : les accès fonctionnent, les identifiants sont valides, les alertes vous parviennent.
- **Niveaux de gravité.** Une ligne par niveau, avec la définition du point de vue du client, un exemple et la réponse attendue.
- **Procédures.** Une section par alerte, nommée exactement comme l'alerte l'est dans l'outil d'astreinte, avec la condition de déclenchement, des étapes numérotées, les commandes dans des blocs de code et des encarts d'avertissement là où une étape peut aggraver la situation.
- **Escalade, après l'incident et aide-mémoire.** Qui appeler, que faire avant de clore l'incident, et des tableaux récapitulant tableaux de bord et commandes.

Les consignes placées sous les titres sont des commentaires Markdown : visibles dans l'éditeur et par l'assistant IA, jamais sur la page ni dans le PDF.

## Pourquoi il convient à un runbook

- **Des numéros de section fournis par le thème.** Le thème numérote les sections : vous renvoyez à « la section 3.2 » pendant un appel, et les numéros restent justes quand vous déplacez une section.
- **Des blocs de code** avec coloration syntaxique, pour les commandes que l'on copie.
- **Des listes de tâches** que le lecteur coche dans l'aperçu.
- **Un PDF pour l'astreinte.** Exportez un PDF mis en pages, avec le titre et la date sur chaque page, puis imprimez-le ou joignez-le à la passation d'astreinte.
- **Plusieurs responsables.** Chaque équipe modifie ses propres procédures dans le même document. Le journal d'activité montre qui a modifié une étape et quand, et un état antérieur peut être restauré.

## Questions

::faq{json-ld}
---
items:
  - q: Les sections sont-elles numérotées ?
    a: Oui. Le thème Runbook d'astreinte numérote les sections, ce qui permet de dire « voir 3.2 » pendant un appel. Vous ne tapez jamais les numéros.
  - q: Puis-je mettre des commandes dans le runbook ?
    a: Oui. Utilisez des blocs de code, en précisant si vous le souhaitez un langage pour la coloration syntaxique. Les commandes sur plusieurs lignes restent groupées.
  - q: Se connecte-t-il à notre outil d'astreinte ou de supervision ?
    a: Non. markoto n'a pas d'intégration avec les outils d'astreinte ou de supervision. Nommez chaque procédure exactement comme l'alerte, pour qu'on puisse la retrouver par une recherche.
  - q: Plusieurs équipes peuvent-elles modifier un même runbook ?
    a: Oui. Toutes les personnes autorisées à modifier écrivent en même temps et commentent une étape, et le journal d'activité enregistre qui a modifié quoi.
---
::

::cta{title="Un runbook que l'on peut suivre à 3 h du matin." label="Utiliser ce modèle" template="runbook"}
Gratuit sur markoto.app, sans inscription.
::
