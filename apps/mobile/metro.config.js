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

// 5. Force resolution order to prefer browser/react-native versions
config.resolver.resolverMainFields = ['react-native', 'browser', 'main'];

// 6. Custom resolver to force axios to use browser version
const originalResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
    // Redirect axios imports to the browser version
    if (moduleName === 'axios') {
        const browserAxiosPath = path.resolve(
            workspaceRoot,
            'node_modules/axios/dist/browser/axios.cjs'
        );
        return {
            filePath: browserAxiosPath,
            type: 'sourceFile',
        };
    }

    // Block Node.js specific modules that shouldn't be in React Native
    if (moduleName === 'crypto' ||
        moduleName === 'http' ||
        moduleName === 'https' ||
        moduleName === 'url' ||
        moduleName === 'stream' ||
        moduleName === 'zlib' ||
        moduleName === 'net' ||
        moduleName === 'tls' ||
        moduleName === 'dns' ||
        moduleName === 'fs') {
        // Return empty module for Node.js built-ins
        return {
            filePath: require.resolve('./empty-module.js'),
            type: 'sourceFile',
        };
    }

    // Use default resolver for everything else
    if (originalResolveRequest) {
        return originalResolveRequest(context, moduleName, platform);
    }
    return context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
