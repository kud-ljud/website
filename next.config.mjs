/** @type {import('next').NextConfig} */
export default {
  output: "export", // plain static files in out/, which Netlify serves
  trailingSlash: true,
  images: { unoptimized: true },
};
