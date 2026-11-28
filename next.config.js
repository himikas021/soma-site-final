module.exports = {
  reactStrictMode: true,
  // The research page lives under リソース; keep the short /evidence link working.
  async redirects() {
    return [{ source: "/evidence", destination: "/resources/evidence", permanent: true }];
  },
};
