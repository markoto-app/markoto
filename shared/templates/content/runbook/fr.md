<!-- Un guide d'astreinte (runbook) pour un service ou une plateforme. Le bloc de titre affiche le titre, les services couverts (sous-titre), l'équipe responsable et la date ; la date figure sur chaque page parce que les versions imprimées se périment. Les numéros de section viennent du thème, de sorte que « voir 3.2 » fonctionne pendant un appel. -->

# Comment utiliser ce guide

<!-- Deux ou trois phrases : à qui il s'adresse, quels services il couvre et comment une procédure est construite (l'alerte qui vous amène ici, puis les étapes dans l'ordre). Demandez au lecteur de consigner ce qu'il fait dans le canal d'incident au fur et à mesure. -->

> [!IMPORTANT]
> Si des clients sont touchés et que vous n'avez pas trouvé la cause au bout de 15 minutes, déclarez un incident et alertez le responsable d'incident.

## Avant votre astreinte

<!-- Une liste que l'ingénieur coche lors de la passation : les accès fonctionnent, les jetons sont valides, les alertes lui parviennent, il a lu les notes de passation. Mettez entre accents graves la commande qui vérifie chaque point. -->

- [ ] Vous accédez à l'environnement de production : `commande pour vérifier l'accès`.
- [ ] Vos identifiants sont valides pour toute la durée de l'astreinte.
- [ ] L'application d'alerte est installée et une alerte de test vous est parvenue.
- [ ] Vous avez lu les notes de passation.

# Niveaux de gravité

<!-- Une ligne par niveau, du plus grave au moins grave. Une définition du point de vue du client, un exemple concret avec un seuil, et ce qu'exige le niveau (qui alerter, quand la page de statut est mise à jour). -->

| Niveau | Définition | Exemples | Réponse |
|---|---|---|---|
| SEV-1 | | | |
| SEV-2 | | | |
| SEV-3 | | | |

# Procédures

<!-- Un H2 par alerte, nommé exactement comme l'alerte dans l'outil d'astreinte, pour que l'ingénieur puisse le rechercher. Commencez par la ligne en gras « Alerte : » (condition et seuil), puis des étapes numérotées dans l'ordre d'exécution : ce qu'il faut vérifier, la commande exacte, ce que signifie chaque résultat et quand escalader. Placez les commandes sur plusieurs lignes dans un bloc de code à l'intérieur de l'étape. Copiez le bloc de procédure pour chaque alerte supplémentaire. -->

## NomDeLAlerte

**Alerte :** Condition et seuil qui la déclenchent.

1. Consultez le tableau de bord du composant concerné.
2. Regardez le changement le plus récent :
   ```bash
   command --to-run
   ```
3. Si ce changement est la cause, annulez-le. Sinon, passez à l'étape 4.
4. Vérifiez que l'alerte disparaît en quelques minutes. Si ce n'est pas le cas, escaladez.

<!-- Utilisez une alerte là où une étape peut aggraver la situation : > [!WARNING] pour une commande risquée, > [!CAUTION] pour une action qui fait perdre des données. -->

## NomDeLaSecondeAlerte

**Alerte :** Condition et seuil qui la déclenchent.

1. Première étape.
2. Deuxième étape.

> [!WARNING]
> Ce qu'il ne faut pas faire ici, et pourquoi.

---

# Escalade

<!-- Qui appeler quand la procédure ne suffit pas : une ligne par domaine, un premier et un second contact (des rôles, pas seulement des noms), les horaires qu'ils couvrent et comment les joindre (identifiant d'astreinte, numéro de téléphone). -->

| Domaine | Premier contact | Second contact | Horaires | Comment |
|---|---|---|---|---|
| Responsable d'incident | | | 24 h/24, 7 j/7 | |
| | | | | |

# Après l'incident

<!-- Ce qui doit être fait avant de clore l'incident. Limitez-vous aux points que l'on oublie. -->

- [ ] Le canal d'incident contient une chronologie avec des horodatages UTC.
- [ ] Les changements temporaires sont listés avec un responsable et une date d'expiration.
- [ ] Un retour d'expérience (post-mortem) est planifié.
- [ ] L'entrée de la page de statut est marquée comme résolue.

# Aide-mémoire

<!-- Des tableaux à consulter au milieu de la nuit : où se trouvent les tableaux de bord et les pages de statut, et les commandes les plus utilisées, avec des paramètres à remplacer entre chevrons. -->

## Tableaux de bord et liens

| Quoi | Où |
|---|---|
| Vue d'ensemble du service | |
| Journaux | |

## Commandes

| Tâche | Commande |
|---|---|
| Journaux récents | `command <service>` |
| Retour arrière | `command <service>` |
