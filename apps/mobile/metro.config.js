const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

// Find the project and workspace roots
const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// 1. Watch all files within the monorepo
config.watchFolders = [workspaceRoot];

// 2. Let Metro know where to resolve packages - prioritize local then root
config.resolver.nodeModulesPaths = [
    path.resolve(projectRoot, 'node_modules'),
    path.resolve(workspaceRoot, 'node_modules'),
];

// 3. Ensure we can resolve from the workspace root's node_modules
config.resolver.extraNodeModules = {
    'expo-router': path.resolve(workspaceRoot, 'node_modules/expo-router'),
};

// 4. Set the project root explicitly
config.projectRoot = projectRoot;

module.exports = config;
