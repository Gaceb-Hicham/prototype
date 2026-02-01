// Monorepo entry point - redirects to mobile app
// This file exists at the monorepo root to support Android builds
// when using npm workspaces which hoists node_modules to root

require('./apps/mobile/index.js');

