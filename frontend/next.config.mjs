/** @type {import('next').NextConfig} */
const nextConfig = {
    // Ensure CSS modules work properly
    webpack(config) {
        return config;
    },
    // Disable React strict mode to help with hydration errors
    reactStrictMode: false,
    // Add any other configurations here
};

export default nextConfig;
