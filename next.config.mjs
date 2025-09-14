/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    const assetRule = config.module.rules.find((rule) => {
      return rule.test && rule.test instanceof RegExp && rule.test.test(".svg");
    });
    if (assetRule) {
      assetRule.exclude = /\.svg$/i;
    }

    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ["@svgr/webpack"],
    });

    return config;
  },
};

export default nextConfig;
