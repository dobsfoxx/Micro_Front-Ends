import NextFederationPlugin from '@module-federation/nextjs-mf';

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config, { isServer }) {
    if (!isServer) {
      config.plugins.push(
        new NextFederationPlugin({
          name: 'cardapio',
          filename: 'static/chunks/remoteEntry.js',
          exposes: {
            './Cardapio': './src/components/Cardapio/Cardapio.jsx',
          },
          shared: {
            react: { singleton: true, requiredVersion: false },
            'react-dom': { singleton: true, requiredVersion: false },
          },
        })
      );
    }
    return config;
  },
  reactStrictMode: true,
};

export default nextConfig;
