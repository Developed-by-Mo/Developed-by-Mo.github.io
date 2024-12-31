/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    basePath: process.env.NODE_ENV === 'production' ? '/Developed-by-Mo.github.io' : '',
    assetPrefix: process.env.NODE_ENV === 'production' ? '/Developed-by-Mo.github.io/' : '',
    images: {
      unoptimized: true,
    },
  }
  
  module.exports = nextConfig
  
  