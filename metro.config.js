const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

// Workspace root is this directory
const workspaceRoot = __dirname;
// Mobile app directory
const mobileRoot = path.resolve(workspaceRoot, 'apps/mobile');

const config = getDefaultConfig(workspaceRoot);

// Watch all files in the mobile app and packages
config.watchFolders = [
    mobileRoot,
    path.resolve(workspaceRoot, 'packages'),
];

// Resolve modules from workspace root (where node_modules are)
config.resolver.nodeModulesPaths = [
    path.resolve(workspaceRoot, 'node_modules'),
];

// Ensure proper resolution of expo-router and other packages
config.resolver.extraNodeModules = new Proxy(
    {},
    {
        get: (target, name) => {
            return path.join(workspaceRoot, 'node_modules', name);
        },
    }
);

// Set the project root
config.projectRoot = workspaceRoot;

module.exports = config;
