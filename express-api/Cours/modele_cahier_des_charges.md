# Cahier des charges – [Nom du projet]

| | |
|---|---|
| **Version** | [1.0] |
| **Date** | [jj/mm/aaaa] |
| **Rédigé par** | [Nom, rôle] |
| **Validé par** | [Nom, rôle, date] |

## Historique des versions

| Version | Date | Auteur | Modifications |
|---|---|---|---|
| 1.0 | [jj/mm/aaaa] | [Nom] | Création du document |

---

## 1. Présentation du projet

### 1.1 Contexte

> Consigne : situation actuelle, problème rencontré, origine du besoin.

*Exemple : L'établissement gère aujourd'hui les inscriptions sur papier et via des fichiers Excel, ce qui entraîne des erreurs de saisie, des pertes de dossiers et des délais de traitement de plusieurs semaines.*

### 1.2 Objectifs

> Consigne : ce que le projet doit atteindre, de façon mesurable si possible.

- *Ex : Réduire le délai de traitement d'une inscription de 15 jours à 2 jours.*
- *Ex : Centraliser tous les dossiers dans une base unique.*

### 1.3 Périmètre

> Consigne : ce qui est inclus et ce qui est exclu.

**Inclus :** *Ex : inscription en ligne, suivi des dossiers, notifications par e-mail.*

**Exclu :** *Ex : paiement en ligne, application mobile native.*

### 1.4 Parties prenantes

| Rôle | Nom | Responsabilité |
|---|---|---|
| Client / Maître d'ouvrage | *[Nom]* | *Valide les livrables* |
| Chef de projet | *[Nom]* | *Pilote le projet* |
| Équipe de développement | *[Noms]* | *Réalise la solution* |
| Utilisateurs finaux | *[Profils]* | *Utilisent la solution* |

---

## 2. Description des besoins

### 2.1 Utilisateurs et rôles

| Rôle | Description | Droits principaux |
|---|---|---|
| *Étudiant* | *Dépose et suit son dossier* | *Créer, consulter, modifier son dossier* |
| *Administrateur* | *Gère les dossiers* | *Valider, rejeter, exporter* |

### 2.2 Besoins fonctionnels

> Consigne : une exigence = un identifiant, une description claire, une priorité (MoSCoW : Must / Should / Could / Won't).

| ID | Exigence | Priorité | Critère d'acceptation |
|---|---|---|---|
| F-01 | *Le système permet à un étudiant de créer un compte avec son e-mail.* | Must | *Un e-mail de confirmation est reçu en moins de 1 minute.* |
| F-02 | *L'étudiant peut téléverser ses pièces justificatives (PDF, max 5 Mo).* | Must | *Les fichiers non conformes sont refusés avec un message d'erreur.* |
| F-03 | *L'administrateur peut valider ou rejeter un dossier avec un motif.* | Must | *L'étudiant est notifié automatiquement.* |
| F-04 | *Export de la liste des dossiers au format Excel.* | Could | *Le fichier contient tous les champs filtrés.* |

### 2.3 Besoins non fonctionnels

| Catégorie | Exigence | Exemple de mesure |
|---|---|---|
| Performance | *Temps de réponse des pages* | *< 2 secondes pour 95 % des requêtes* |
| Disponibilité | *Taux de disponibilité* | *99 % hors maintenance planifiée* |
| Sécurité | *Authentification et protection des données* | *Mots de passe chiffrés, HTTPS obligatoire* |
| Compatibilité | *Navigateurs et appareils* | *Chrome, Firefox, Edge, mobile responsive* |
| Utilisabilité | *Facilité d'usage* | *Inscription réalisable en moins de 5 minutes* |
| Maintenabilité | *Qualité du code, documentation* | *Code versionné sous Git, documentation à jour* |

### 2.4 Contraintes

> Consigne : techniques, légales, budgétaires, organisationnelles.

- *Ex : Hébergement sur le serveur de l'établissement.*
- *Ex : Technologies imposées : Java / PostgreSQL.*
- *Ex : Conformité à la réglementation sur la protection des données personnelles.*

---

## 3. Spécifications techniques

### 3.1 Stack technique et justification des choix

> Consigne : pour chaque couche, indiquer la technologie retenue, la version, la raison du choix et les alternatives écartées.

| Couche | Technologie (version) | Justification | Alternatives écartées |
|---|---|---|---|
| Frontend | *React 18* | *Maîtrise de l'équipe, écosystème riche* | *Vue, Angular* |
| Backend | *Spring Boot 3 (Java 21)* | *Robustesse, imposé par le client* | *Node.js, Django* |
| Base de données | *PostgreSQL 16* | *Fiabilité, support JSON, gratuité* | *MySQL, MongoDB* |
| Authentification | *JWT + Spring Security* | *Standard, sans état* | *Sessions serveur* |

### 3.2 Architecture détaillée

> Consigne : description et diagrammes de haut niveau (composants, déploiement, séquence des flux critiques).

*Exemple : Application web en architecture 3 tiers : interface React, API REST Spring Boot, base PostgreSQL. Diagramme de séquence fourni pour le flux « dépôt d'un dossier ».*

| Diagramme | Contenu | Référence annexe |
|---|---|---|
| Composants | *Modules et dépendances* | *Annexe A* |
| Déploiement | *Serveurs, conteneurs, réseau* | *Annexe B* |
| Séquence | *Flux d'authentification, dépôt de dossier* | *Annexe C* |

### 3.3 Interfaces avec d'autres systèmes

| Système externe | Type d'échange | Données échangées |
|---|---|---|
| *Service d'e-mail (SMTP)* | *Envoi* | *Notifications* |

### 3.4 Modélisation UML

> Consigne : liste des diagrammes UML à produire et à joindre.

| Diagramme | Objectif | Exemple |
|---|---|---|
| Cas d'utilisation | *Fonctionnalités par acteur* | *L'étudiant dépose un dossier* |
| Classes | *Structure du domaine* | *Étudiant, Dossier, Pièce* |
| États-transitions | *Cycle de vie d'un objet* | *Dossier : brouillon, soumis, validé, rejeté* |
| Activité | *Processus métier* | *Traitement d'une inscription* |

### 3.5 Modèle de données détaillé

> Consigne : MCD/MLD, types, contraintes d'intégrité, index, volumétrie estimée.

| Entité | Attributs clés | Contraintes | Volumétrie estimée |
|---|---|---|---|
| *Étudiant* | *id, nom, email, date_naissance* | *email unique, non nul* | *5 000 lignes/an* |
| *Dossier* | *id, étudiant_id, statut, date_dépôt* | *clé étrangère vers Étudiant* | *5 000 lignes/an* |
| *Pièce justificative* | *id, dossier_id, type, chemin_fichier* | *taille max 5 Mo* | *20 000 lignes/an* |

### 3.6 Spécification de l'API

> Consigne : endpoints, méthodes, formats, codes de retour. Joindre la spécification OpenAPI (Swagger).

| Méthode | Endpoint | Description | Accès | Codes de retour |
|---|---|---|---|---|
| POST | */api/auth/login* | *Connexion* | *Public* | *200, 401* |
| POST | */api/dossiers* | *Créer un dossier* | *Étudiant* | *201, 400, 403* |
| GET | */api/dossiers/{id}* | *Consulter un dossier* | *Étudiant, Admin* | *200, 404* |
| PATCH | */api/dossiers/{id}/statut* | *Valider ou rejeter* | *Admin* | *200, 403, 404* |

**Conventions :** *format JSON, versionnage `/api/v1`, pagination `?page=&size=`, format d'erreur `{code, message, détails}`.*

### 3.7 Sécurité détaillée

> Consigne : mesures concrètes, rattachées aux risques identifiés.

| Domaine | Exigence | Exemple de mise en œuvre |
|---|---|---|
| Authentification | *Mots de passe robustes, verrouillage après échecs* | *BCrypt, 5 tentatives maximum* |
| Autorisation | *Contrôle d'accès par rôle* | *RBAC, vérification côté serveur* |
| Protection OWASP Top 10 | *Injection, XSS, CSRF, contrôle d'accès défaillant* | *Requêtes paramétrées, échappement, jetons CSRF* |
| Transport | *Chiffrement des échanges* | *HTTPS/TLS 1.2 minimum* |
| Secrets | *Aucun secret dans le code* | *Variables d'environnement, coffre-fort* |
| Données personnelles | *Minimisation, durée de conservation* | *Suppression après 5 ans* |
| Sauvegardes | *Fréquence et test de restauration* | *Quotidienne, restauration testée chaque mois* |

### 3.8 Environnements et déploiement

> Consigne : environnements, chaîne d'intégration et de déploiement continus, conteneurisation.

| Environnement | Usage | Données | Déploiement |
|---|---|---|---|
| Développement | *Poste des développeurs* | *Fictives* | *Docker Compose local* |
| Test / Recette | *Validation par le client* | *Anonymisées* | *Automatique à chaque fusion sur `develop`* |
| Production | *Utilisateurs finaux* | *Réelles* | *Manuel validé, depuis `main`* |

**Pipeline CI/CD :** *build, tests unitaires, analyse statique, tests d'intégration, construction de l'image Docker, déploiement.*

### 3.9 Stratégie de tests

> Consigne : types de tests, outils, responsabilités, seuils.

| Type de test | Outil | Périmètre | Objectif |
|---|---|---|---|
| Unitaires | *JUnit, Jest* | *Services, composants* | *Couverture ≥ 80 %* |
| Intégration | *Testcontainers* | *API + base de données* | *Tous les endpoints* |
| Bout en bout | *Cypress* | *Parcours critiques* | *Inscription, dépôt, validation* |
| Performance | *JMeter* | *API* | *100 utilisateurs simultanés* |
| Sécurité | *OWASP ZAP* | *Application complète* | *Aucune faille critique* |
| Recette | *Cahier de recette* | *Exigences « Must »* | *PV signé par le client* |

### 3.10 Gestion de configuration et workflow Git

> Consigne : organisation du dépôt, branches, revue de code.

- **Dépôt :** *[URL du dépôt]*
- **Branches :** *`main` (production), `develop` (intégration), `feature/*`, `fix/*`.*
- **Commits :** *convention Conventional Commits, ex : `feat(auth): ajout de la connexion JWT`.*
- **Revue de code :** *pull request obligatoire, 1 relecteur minimum, pipeline vert avant fusion.*
- **Versionnage :** *SemVer (MAJEUR.MINEUR.CORRECTIF), tags à chaque livraison.*

### 3.11 Standards de code et qualité

> Consigne : conventions et outils de contrôle automatique.

| Élément | Standard | Outil |
|---|---|---|
| Style de code | *Google Java Style, ESLint Airbnb* | *Checkstyle, ESLint* |
| Formatage | *Automatique* | *Prettier* |
| Analyse statique | *Zéro bug bloquant, dette < 5 %* | *SonarQube* |
| Nommage | *Anglais pour le code, français pour la documentation* | *Revue de code* |
| Dépendances | *Mise à jour et audit de vulnérabilités* | *Dependabot, OWASP Dependency-Check* |

### 3.12 Supervision et exploitation

> Consigne : journalisation, surveillance, alertes, continuité.

| Domaine | Exigence | Outil / Exemple |
|---|---|---|
| Logs | *Centralisés, niveaux définis, sans donnée sensible* | *ELK, Loki* |
| Monitoring | *CPU, mémoire, temps de réponse, erreurs* | *Prometheus, Grafana* |
| Alertes | *Notification en cas d'indisponibilité ou de taux d'erreur élevé* | *E-mail, Slack* |
| Reprise d'activité | *RTO : 4 h, RPO : 24 h* | *Procédure documentée* |

### 3.13 Documentation technique attendue

| Document | Contenu | Format |
|---|---|---|
| README | *Présentation, prérequis, lancement rapide* | *Markdown* |
| Guide d'installation | *Installation et configuration pas à pas* | *Markdown / PDF* |
| Documentation d'API | *Endpoints, exemples de requêtes* | *OpenAPI / Swagger UI* |
| Dossier d'architecture | *Diagrammes et choix techniques* | *PDF* |
| Guide d'exploitation | *Déploiement, supervision, sauvegardes, incidents* | *PDF* |

### 3.14 Dimensionnement

> Consigne : volumes attendus et capacité à absorber la charge.

| Paramètre | Valeur estimée | Marge de croissance |
|---|---|---|
| Utilisateurs inscrits | *5 000* | *+20 % par an* |
| Utilisateurs simultanés (pic) | *200* | *+20 % par an* |
| Requêtes par seconde (pic) | *50* | *x2* |
| Stockage des fichiers | *100 Go* | *+30 Go par an* |
| Taille de la base de données | *10 Go* | *+3 Go par an* |

---

## 4. Livrables

| Livrable | Description | Format | Date de livraison |
|---|---|---|---|
| *Dossier de conception* | *UML, architecture* | *PDF* | *[jj/mm/aaaa]* |
| *Application* | *Code source + version déployée* | *Dépôt Git + URL* | *[jj/mm/aaaa]* |
| *Documentation utilisateur* | *Guide d'utilisation* | *PDF* | *[jj/mm/aaaa]* |
| *Jeu de tests* | *Tests unitaires et d'intégration* | *Dépôt Git* | *[jj/mm/aaaa]* |

---

## 5. Planning prévisionnel

| Phase | Début | Fin | Jalon de validation |
|---|---|---|---|
| *Analyse et conception* | *[jj/mm]* | *[jj/mm]* | *Validation du dossier de conception* |
| *Développement* | *[jj/mm]* | *[jj/mm]* | *Livraison de la version bêta* |
| *Tests et recette* | *[jj/mm]* | *[jj/mm]* | *PV de recette* |
| *Déploiement* | *[jj/mm]* | *[jj/mm]* | *Mise en production* |

---

## 6. Budget et ressources

| Poste | Quantité | Coût unitaire | Total |
|---|---|---|---|
| *Charge de développement (jours/homme)* | *[x]* | *[x]* | *[x]* |
| *Hébergement* | *[x]* | *[x]* | *[x]* |
| **Total** | | | **[x]** |

---

## 7. Recette et critères d'acceptation

> Consigne : comment le client validera la livraison.

- *Ex : 100 % des exigences « Must » fonctionnent conformément aux critères d'acceptation.*
- *Ex : Aucune anomalie critique ou bloquante ouverte.*
- *Ex : Documentation livrée et validée.*

---

## 8. Risques

| Risque | Probabilité | Impact | Mesure préventive |
|---|---|---|---|
| *Changement de périmètre en cours de projet* | Moyenne | Élevé | *Processus de validation des changements* |
| *Indisponibilité d'un membre clé* | Moyenne | Moyen | *Documentation et binômage* |

---

## 9. Glossaire

| Terme | Définition |
|---|---|
| *[Terme]* | *[Définition]* |

---

## 10. Annexes

> Consigne : maquettes, diagrammes UML, documents de référence.
