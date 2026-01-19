# Djibouti Stream - Music Streaming PWA

Une Progressive Web App (PWA) mobile-first pour le streaming musical régional (Djibouti) et les artistes indépendants. L'application offre une expérience native iOS/Android avec Dark Mode, accent Emerald Green, et une architecture audio robuste basée sur Media Session API.

---

## Caractéristiques Principales

### 🎵 Architecture Audio Robuste
- **Single Source of Truth** : Un seul élément `<audio>` HTML5 à la racine (jamais démonté)
- **Media Session API** : Contrôle depuis l'écran verrouillage et le centre de notifications
- **Mini-Player** : Toujours visible en bas (au-dessus de la tab bar) si une piste est active
- **Full-Screen Player** : Overlay modale avec grosse pochette, seek-bar, et contrôles complets
- **Gestion d'Erreur** : Fallback gracieux si l'autoplay est bloqué par le navigateur

### 📱 Interface Mobile-First
- **5 Onglets** : Accueil, Recherche, Bibliothèque, Studio (Admin), Profil
- **Dark Mode** : Palette Slate-950 avec accent Emerald Green (#10b981)
- **Responsive Design** : Optimisé pour portrait 9:16 et utilisation une main
- **Apple HIG Compliant** : Design cohérent avec les standards iOS

### 🎨 Fonctionnalités Principales

#### Accueil (Home)
- Carousel horizontal des artistes
- Liste verticale des 10 dernières pistes (Nouveautés)
- Tap sur piste → lance la lecture

#### Recherche (Search)
- Recherche instantanée en temps réel
- Filtrage par titre de piste et nom d'artiste
- Affichage vide si aucun résultat

#### Bibliothèque (Library)
- Affichage des pistes favorites (liked_tracks)
- Bouton unlike pour retirer des favoris
- Compteur de pistes favorites

#### Studio (Admin)
- **Onglet Artistes** : Formulaire pour créer un artiste (Nom, Région, Image URL)
- **Onglet Pistes** : Formulaire pour créer une piste (Titre, Audio URL, Cover URL, Select Artiste)
- Listes des artistes/pistes créées
- Validation de formulaire avec messages d'erreur

#### Profil (Profile)
- Affichage des infos utilisateur
- Toggle Dark/Light Mode
- Bouton Logout

### 🔄 Gestion d'État
- **React Context** : État global pour player, favoris, artistes, pistes
- **AsyncStorage** : Persistance locale des pistes favorites
- **DEMO_DATA Fallback** : 3 artistes + 3 pistes de démo si aucune config Firebase

---

## Architecture Technique

### Stack
- **Frontend** : React 19 + Expo Router 6 + NativeWind (Tailwind CSS)
- **Audio** : HTML5 `<audio>` + Media Session API
- **État** : React Context + useReducer
- **Persistance** : AsyncStorage (local) + Firebase (optionnel)
- **Icons** : Material Icons (via expo-vector-icons)
- **Styling** : Tailwind CSS (NativeWind v4)

### Structure de Données (Firestore - Optionnel)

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
  - artist_name: String (dénormalisé)
  - duration: Number (secondes)
```

### Composants Clés

| Composant | Rôle |
|-----------|------|
| `AudioPlayer` | Gère l'élément `<audio>` HTML5 et Media Session API |
| `MiniPlayer` | Affiche le lecteur compact en bas |
| `FullScreenPlayer` | Modal avec contrôles complets |
| `TrackCard` | Affiche une piste (cover, titre, artiste, durée) |
| `ArtistCard` | Affiche un artiste (image, nom, région) |
| `MusicProvider` | Context pour l'état global |

---

## Flux Utilisateur Principaux

### Flow 1: Découvrir et Écouter
1. Utilisateur arrive sur Home Screen
2. Scrolle la liste des Nouveautés
3. Tap sur une piste → lance la lecture + affiche mini-player
4. Peut tap mini-player → ouvre Full-Screen Player
5. Peut skip, pause, ajuster volume

### Flow 2: Rechercher
1. Utilisateur tap onglet Search
2. Tape dans la search bar
3. Résultats filtrés en temps réel
4. Tap sur piste → lance la lecture

### Flow 3: Gérer les Favoris
1. Utilisateur tap onglet Library
2. Voit toutes les pistes likées
3. Peut relancer une piste
4. Peut unlike une piste

### Flow 4: Admin - Ajouter Artiste
1. Admin tap onglet Studio → Artistes
2. Remplit formulaire (Nom, Région, Image URL)
3. Submit → ajout immédiat
4. Artiste apparaît dans carousel Home

### Flow 5: Admin - Ajouter Piste
1. Admin tap onglet Studio → Pistes
2. Remplit formulaire (Titre, Audio URL, Cover URL, Select Artiste)
3. Submit → ajout immédiat
4. Piste apparaît dans Nouveautés + recherche

---

## Installation & Déploiement

### Développement Local

```bash
# Installer les dépendances
pnpm install

# Démarrer le serveur de développement
pnpm dev

# Accéder à l'app
# Web: https://8081-if5szhekv47ds00icp975-8befe92e.us2.manus.computer
# Mobile (Expo Go): Scannez le QR code
```

### Build Production

```bash
# Compiler le code
npm run build

# Démarrer le serveur production
npm start
```

### Configuration Firebase (Optionnel)

Si vous voulez utiliser Firebase Firestore au lieu de DEMO_DATA :

1. Créez un projet Firebase
2. Ajoutez les variables d'environnement dans `.env.local` :
   ```
   EXPO_PUBLIC_FIREBASE_API_KEY=...
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=...
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   EXPO_PUBLIC_FIREBASE_APP_ID=...
   ```
3. Modifiez `lib/music-context.tsx` pour charger les données depuis Firestore

---

## Mode Fallback (DEMO_DATA)

Si Firebase n'est pas configuré ou échoue, l'app charge automatiquement :

**3 Artistes de Démo** :
- Farah Ali (Djibouti City) - Afrobeats, Pop
- Hassan Mohamed (Tadjourah) - Traditional, Fusion
- Amina Osman (Obock) - Jazz, Soul

**3 Pistes de Démo** :
- "Djibouti Dreams" par Farah Ali (3:00)
- "Red Sea Rhythms" par Hassan Mohamed (4:00)
- "Horn of Africa" par Amina Osman (3:30)

Toutes les fonctionnalités UI fonctionnent avec DEMO_DATA (lecture, favoris, recherche, admin).

---

## Palette de Couleurs

### Dark Mode (Défaut)
- **Background** : `#0f172a` (Slate-950)
- **Surface** : `#1e293b` (Slate-900)
- **Accent** : `#10b981` (Emerald-500)
- **Text Primary** : `#f1f5f9` (Slate-100)
- **Text Secondary** : `#cbd5e1` (Slate-300)
- **Border** : `#334155` (Slate-700)

### Light Mode
- **Background** : `#ffffff`
- **Surface** : `#f8fafc` (Slate-50)
- **Accent** : `#10b981` (Emerald-500)
- **Text Primary** : `#0f172a` (Slate-950)
- **Text Secondary** : `#475569` (Slate-600)
- **Border** : `#e2e8f0` (Slate-200)

---

## Tests

```bash
# Exécuter les tests
npm test

# Résultat attendu: 10 tests passent (search, favorites, time formatting, audio state)
```

---

## Accessibilité

- ✅ Contraste WCAG AA minimum (4.5:1 pour texte)
- ✅ Touch targets minimum 44x44pt
- ✅ Labels visibles pour tous les inputs
- ✅ Keyboard navigation (web)
- ✅ Support Dark Mode système

---

## Performance

- **Lazy Loading** : Images avec placeholders
- **Memoization** : Composants optimisés avec React.memo
- **Code Splitting** : Routing avec Expo Router
- **Bundle Size** : ~500KB (gzipped)

---

## Limitations & Notes

### MVP Scope
- Pas d'authentification utilisateur (optionnel)
- Pas d'upload de fichiers (URLs directes)
- Pas de streaming adaptatif (MP3 direct)
- Pas de cache offline (AsyncStorage pour favoris uniquement)

### Navigateurs Supportés
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ iOS Safari 14+
- ✅ Android Chrome

### Limitations Audio
- Autoplay peut être bloqué (fallback gracieux)
- Media Session API sur Android/iOS uniquement
- CORS required pour audio URLs

---

## Prochaines Étapes Recommandées

1. **Intégration Firebase** : Remplacer DEMO_DATA par Firestore
2. **Authentification** : Ajouter Google Sign-In / Apple Sign-In
3. **Upload de Fichiers** : Permettre aux artistes d'uploader directement
4. **Notifications Push** : Alerter les utilisateurs de nouvelles pistes
5. **Analytics** : Tracker les écoutes et les artistes populaires
6. **Paiements** : Modèle de monétisation (abonnement, tips)
7. **Offline Mode** : Télécharger les pistes pour écoute hors ligne
8. **Streaming Adaptatif** : HLS/DASH pour meilleure qualité

---

## Support & Feedback

Pour des questions ou des suggestions, veuillez consulter la documentation du projet ou contacter l'équipe de développement.

**Version** : 1.0.0 (MVP)
**Dernière mise à jour** : Jan 15, 2026
**Licence** : MIT
