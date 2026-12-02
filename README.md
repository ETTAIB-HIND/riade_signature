# Riadé

Prototype frontend académique d'une plateforme de réservation de riads et maisons d'hôtes au Maroc.
Toutes les données sont fictives ; le paiement et la disponibilité sont simulés.

## Démarrage

```bash
npm install
npm run dev      # développement
npm run build    # vérification TypeScript strict + build de production
npm run preview  # prévisualisation du build
```

## Stack

React 18 · TypeScript strict · Vite · React Router v6 · CSS pur.

## Parcours

Accueil → Destinations → Destination → Maison → Chambre → Réservation (3 étapes) → Confirmation.
Les prix se convertissent instantanément (MAD / EUR / USD) via le sélecteur du header.


## Riadé Signature Edition — fusion des deux versions

Cette édition conserve l'identité visuelle et les quatre vidéos Hero de la version `sara_hind_riade`, et intègre plusieurs fonctionnalités de la version v4 :

- Catalogue étendu à 12 destinations et 19 propriétés.
- Pages Transport et Propriétés (candidature partenaire).
- Espace de démonstration Admin pour examiner les candidatures.
- Favoris persistés localement dans le navigateur.
- Pages Account et Help conservées.
- Images et galeries locales fusionnées.

### Lancement

```bash
npm install
npm run dev
```

Vérification de production :

```bash
npm run build
```

### Limites du prototype

Les demandes de transport, candidatures, favoris et données de démonstration sont conservés localement dans le navigateur. L'espace Admin n'est pas protégé par une authentification serveur. La connexion, le paiement et les réservations ne constituent pas des services de production. Un backend, une authentification sécurisée et un système de paiement réel restent nécessaires avant toute mise en ligne commerciale.
