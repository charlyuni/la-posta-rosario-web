/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.supabase.co" },
      // Fotos libres relacionadas (Pexels)
      { protocol: "https", hostname: "images.pexels.com" },
      // Fotos de ejemplo para las notas de prueba (se pueden quitar al lanzar).
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;
