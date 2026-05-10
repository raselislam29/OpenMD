import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Prevent these server-only packages from being bundled into edge functions
  // or accidentally included in client-side code during the build.
  serverExternalPackages: ['web-push', 'resend'],
}

export default nextConfig
