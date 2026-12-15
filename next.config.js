/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/about', destination: '/#about', permanent: true },
      { source: '/about.html', destination: '/#about', permanent: true },
      { source: '/projects', destination: '/#work', permanent: true },
      { source: '/projects.html', destination: '/#work', permanent: true },
      { source: '/certifications', destination: '/#credentials', permanent: true },
      { source: '/certifications.html', destination: '/#credentials', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/contact.html', destination: '/#contact', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
    ]
  },
}

module.exports = nextConfig
