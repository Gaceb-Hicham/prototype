# VELORA

> Application e-commerce élégante pour la mode féminine en Algérie

## 🌟 Vue d'ensemble

VELORA est une plateforme mobile de commerce électronique permettant aux boutiques partenaires de présenter leurs produits de mode féminine. L'application offre une expérience d'achat unique où les utilisateurs découvrent des produits variés et bénéficient automatiquement du meilleur prix disponible.

## 🏗️ Architecture

```
velora/
├── apps/
│   └── mobile/          # Application React Native/Expo
├── packages/
│   └── api/             # Backend Node.js/Express
└── package.json         # Workspace root
```

## 🚀 Technologies

### Mobile
- React Native + Expo SDK 52
- TypeScript
- Zustand (state management)
- React Navigation

### Backend
- Node.js 20+ LTS
- Express.js
- Prisma ORM
- PostgreSQL

### Paiements
- Stripe (cartes, Apple Pay, Google Pay)
- Paiement à la livraison

## 📦 Installation

```bash
# Cloner le repository
git clone https://github.com/your-org/velora.git
cd velora

# Installer les dépendances
npm install

# Lancer l'application mobile
npm run mobile

# Lancer l'API (development)
npm run api
```

## 💳 Modes de Paiement

1. **Paiement anticipé** - Carte bancaire, Apple Pay, Google Pay
2. **Paiement à la livraison** - Cash à la réception
3. **Livraison prépayée** - Frais de port payés à l'avance, produit payé à la livraison

## 🌍 Expansion

- **Phase 1**: Algérie
- **Phase 2**: Maghreb (Tunisie, Maroc)
- **Phase 3**: Afrique du Nord & Moyen-Orient
- **Phase 4**: Mondial

## 📄 Licence

Propriétaire - Tous droits réservés
