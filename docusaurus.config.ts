export default {
  title: 'Stratosphere Docs',
  tagline: 'Open-Source Python Hyper-Visor made for and by the community.',
  url: 'https://stratosphere-ve.github.io', // TODO: get a real domain
  baseUrl: '/',
  favicon: 'img/logo.png',
  organizationName: 'stratosphere-ve',
  projectName: 'docusaurus',
  themeConfig: {
    navbar: {
      title: 'Stratosphere Docs',
      logo: {
        alt: 'Stratosphere Logo',
        src: 'img/logo.png',
      },
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            { label: 'Home', to: '/' },
            { label: 'Installation', to: '/setup/install' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'GitHub', href: 'https://github.com/stratosphere-ve' },
            { label: 'Discord', href: 'https://discord.gg/' },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Stratosphere`,
    },
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/', 
          editUrl: 'https://github.com/stratosphere-ve/stratosphere-docs/edit/main/',
        },
        blog: false, 
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      },
    ],
  ],
};
