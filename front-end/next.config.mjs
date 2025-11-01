/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
            {
                protocol: 'https',
                hostname: 'developmentteam.nyc3.digitaloceanspaces.com',
            },
            {
                protocol: 'https',
                hostname: 'flagcdn.com',
            },
             {
                protocol: 'https',
                hostname: 'i2.seadn.io',
            },
            {
                protocol: 'https',
                hostname: 'i.seadn.io',
            },
            {
                protocol: 'https',
                hostname: 'img.reservoir.tools',
            },
             {
                protocol: 'https',
                hostname: 'theuniverseye.s3.me-central-1.amazonaws.com',
            },
        ],
    }
};

export default nextConfig;