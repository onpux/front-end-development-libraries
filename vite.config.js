import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

const productionCsp = {
  name: 'production-content-security-policy',
  transformIndexHtml(html) {
    const policy = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "script-src 'self'",
      "style-src 'self'",
      "img-src 'self' https:",
      "font-src 'self'",
      "connect-src 'self'",
      "form-action 'self'",
    ].join('; ');

    return html.replace(
      '<head>',
      `<head>\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`,
    );
  },
};

export default defineConfig(({ command }) => ({
  plugins: [react(), ...(command === 'build' ? [productionCsp] : [])],
  base: '/front-end-development-libraries/',
  test: {
    environment: 'jsdom',
    environmentOptions: {
      jsdom: { url: 'https://markdown-preview.test/' },
    },
    include: ['src/**/*.test.js'],
  },
}));