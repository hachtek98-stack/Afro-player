# Djibouti Stream - Mobile App Design

## Overview
**Djibouti Stream** est une Progressive Web App (PWA) mobile-first pour le streaming musical régional (Djibouti) et les artistes indépendants. L'application suit les **Apple Human Interface Guidelines (HIG)** avec un design Dark Mode, accent Emerald Green, et typographie moderne sans-serif.

---

## Screen List

### 1. **Home Screen** (`/home`)
- **Purpose**: Découverte musicale et accès rapide aux contenus populaires
- **Content**:
  - Carousel horizontal des artistes (avec image de profil + nom)
  - Section "Nouveautés" : liste verticale des 10 dernières pistes ajoutées
  - Chaque piste affiche : cover image, titre, artiste, durée
- **Interactions**:
  - Tap sur artiste → détails artiste (future feature)
  - Tap sur piste → lance la lecture + affiche mini-player en bas
  - Swipe horizontal sur carousel pour explorer artistes

### 2. **Search Screen** (`/search`)
- **Purpose**: Recherche et filtrage instantanés
- **Content**:
  - Search bar en haut (avec icône loupe)
  - Résultats en temps réel : pistes + artistes
  - Affichage vide si aucun résultat
- **Interactions**:
  - Tap sur piste → lance la lecture
  - Tap sur artiste → détails artiste

### 3. **Library Screen** (`/library`)
- **Purpose**: Accès aux pistes favorites (liked_tracks)
- **Content**:
  - Liste verticale des pistes "likées"
  - Affichage vide si aucune piste favorite
  - Chaque piste : cover, titre, artiste, durée, bouton unlike
- **Interactions**:
  - Tap sur piste → lance la lecture
  - Swipe ou bouton pour retirer des favoris

### 4. **Studio Screen** (`/studio`) - ADMIN ONLY
- **Purpose**: Interface d'administration pour ajouter artistes et pistes
- **Content**:
  - Deux onglets/sections :
    - **Artistes** : Formulaire pour créer un artiste (Nom, Région, Image URL)
    - **Pistes** : Formulaire pour créer une piste (Titre, Audio URL, Cover URL, Select Artiste)
  - Liste des artistes/pistes créées (avec option suppression)
- **Interactions**:
  - Remplir formulaire → Submit → Firebase Firestore
  - Affichage immédiat des nouvelles données
  - Mode fallback : données DEMO_DATA si Firebase échoue

### 5. **Profile Screen** (`/profile`)
- **Purpose**: Informations utilisateur et paramètres
- **Content**:
  - Avatar/initiales utilisateur
  - Email (si connecté)
  - Bouton Dark/Light Mode toggle
  - Bouton Logout
- **Interactions**:
  - Toggle Dark/Light Mode
  - Logout → retour à accueil

---

## Primary Content and Functionality

### Audio Player Architecture (CRITICAL)
- **Single Source of Truth**: Un seul élément `<audio>` HTML5 à la racine (jamais démonté)
- **Media Session API**: Contrôle depuis écran verrouillage + centre notifications
- **Mini-Player**: Toujours visible en bas (au-dessus de la tab bar) si une piste est active
  - Affiche : cover thumbnail, titre, artiste, boutons play/pause, skip
  - Tap → ouvre Full-Screen Player
- **Full-Screen Player**: Overlay modale
  - Grosse pochette (cover image)
  - Seek bar avec temps courant / durée
  - Contrôles : play/pause, skip prev/next, like/unlike
  - Fermer → retour à l'écran précédent

### Data Model (Firestore)
```
users/{uid}
  - email: String
  - liked_tracks: Array<track_id>

artists/{id}
  - name: String
  - region: String (ex: "Tadjourah")
  - profile_image: URL
  - genres: Array<String>

tracks/{id}
  - title: String
  - audio_file: URL (direct MP3)
  - cover_image: URL
  - artist_ref: Reference ou ID
  - artist_name: String (dénormalisé pour perf)
  - duration: Number (secondes)
```

### Fallback Mode (DEMO_DATA)
Si Firebase config échoue ou n'est pas disponible :
- L'app charge automatiquement 3 artistes + 3 pistes de démo
- Toutes les fonctionnalités UI fonctionnent (lecture, favoris, recherche)
- Données DEMO_DATA ne sont pas persistées (rechargement = reset)

---

## Key User Flows

### Flow 1: Découvrir et Écouter une Piste
1. Utilisateur arrive sur Home Screen
2. Scrolle la liste des Nouveautés
3. Tap sur une piste → lance la lecture + affiche mini-player
4. Peut tap mini-player → ouvre Full-Screen Player
5. Peut skip, pause, ajuster volume depuis Full-Screen Player
6. Peut like/unlike la piste

### Flow 2: Rechercher une Piste
1. Utilisateur tap onglet Search
2. Tape dans la search bar
3. Résultats filtrés en temps réel (titre + artiste)
4. Tap sur piste → lance la lecture

### Flow 3: Consulter les Favoris
1. Utilisateur tap onglet Library
2. Voit toutes les pistes likées
3. Peut relancer une piste depuis la liste
4. Peut unlike une piste

### Flow 4: Admin - Ajouter un Artiste (Studio)
1. Admin tap onglet Studio
2. Rempli formulaire Artiste (Nom, Région, Image URL)
3. Submit → Firebase Firestore
4. Artiste apparaît immédiatement dans la liste + carousel Home

### Flow 5: Admin - Ajouter une Piste (Studio)
1. Admin tap onglet Studio → onglet Pistes
2. Rempli formulaire Piste (Titre, Audio URL, Cover URL, Select Artiste)
3. Submit → Firebase Firestore
4. Piste apparaît immédiatement dans Nouveautés + recherche

---

## Color Choices

### Brand Palette (Dark Mode Primary)
- **Background**: `#0f172a` (Slate-950, très sombre)
- **Surface**: `#1e293b` (Slate-900, cartes/éléments)
- **Accent (Emerald Green)**: `#10b981` (Emerald-500)
- **Accent Hover**: `#059669` (Emerald-600)
- **Text Primary**: `#f1f5f9` (Slate-100)
- **Text Secondary**: `#cbd5e1` (Slate-300)
- **Border**: `#334155` (Slate-700)
- **Success**: `#10b981` (Emerald-500)
- **Warning**: `#f59e0b` (Amber-500)
- **Error**: `#ef4444` (Red-500)

### Light Mode (Optional)
- **Background**: `#ffffff`
- **Surface**: `#f8fafc` (Slate-50)
- **Accent**: `#10b981`
- **Text Primary**: `#0f172a`
- **Text Secondary**: `#475569`
- **Border**: `#e2e8f0`

---

## Layout Principles

### Mobile Portrait (9:16)
- **Safe Area**: Respecter notch (iPhone) et home indicator
- **Tab Bar**: 56px hauteur + safe area bottom padding
- **Content**: Padding horizontal 16px, vertical 12px
- **One-Handed Usage**: Contrôles principaux dans la moitié inférieure

### Typography
- **Heading 1**: 28px, bold (SF Pro Display)
- **Heading 2**: 20px, semibold
- **Body**: 16px, regular
- **Caption**: 12px, regular (muted color)
- **Font Family**: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif

### Spacing
- **Compact**: 8px
- **Standard**: 16px
- **Large**: 24px
- **XL**: 32px

---

## Interaction Feedback

### Press Feedback
- **Buttons**: Scale 0.97 + opacity 0.9 on press
- **List Items**: Opacity 0.7 on press
- **Icons**: Opacity 0.6 on press

### Haptic Feedback
- **Primary Actions** (play, submit): Light impact
- **Toggles** (like/unlike): Medium impact
- **Success**: Success notification
- **Error**: Error notification

### Loading States
- Spinner centré avec "Chargement..." si applicable
- Skeleton loaders pour listes (future optimization)

---

## Accessibility

- **Contrast**: WCAG AA minimum (4.5:1 pour texte)
- **Touch Targets**: Minimum 44x44pt
- **Labels**: Tous les inputs ont des labels visibles
- **Keyboard Navigation**: Tous les éléments interactifs accessibles au clavier (web)

---

## Notes Techniques

1. **Audio Engine**: Utiliser `expo-audio` avec Media Session API pour contrôle depuis écran verrouillage
2. **Firebase**: Firestore pour données, Auth pour utilisateurs (optionnel pour MVP)
3. **State Management**: React Context + useReducer pour l'état global (player, favoris, etc.)
4. **Styling**: Tailwind CSS via NativeWind (React Native) + Tailwind (web)
5. **Icons**: Lucide-React pour icônes cohérentes
6. **Fallback**: DEMO_DATA si Firebase indisponible
