/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://vistavr.uk",
  generateRobotsTxt: true,
  exclude: ["/api/*"],
};


