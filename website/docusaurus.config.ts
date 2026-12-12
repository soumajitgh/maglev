import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// Fork that hosts this site on GitHub Pages. This is a personal docs fork:
// never point it at OneBusAway/maglev.
const githubUser = 'soumajitgh';
const repoName = 'maglev';
const docsBranch = 'docs/base';
const repoUrl = `https://github.com/${githubUser}/${repoName}`;

const config: Config = {
  title: 'Maglev Docs',
  tagline: 'Notes on the OneBusAway Maglev codebase',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // Served at https://soumajitgh.github.io/maglev/
  url: `https://${githubUser}.github.io`,
  baseUrl: `/${repoName}/`,
  organizationName: githubUser,
  projectName: repoName,
  trailingSlash: false,

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          // Docs-only site: the docs are the home page.
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          editUrl: `${repoUrl}/tree/${docsBranch}/website/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/maglev-header.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Maglev Docs',
      logo: {
        alt: 'Maglev Docs',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: repoUrl,
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Introduction', to: '/'},
            {label: 'Getting started', to: '/getting-started'},
            {label: 'Codebase map', to: '/codebase-map'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'Maglev (upstream)', href: 'https://github.com/OneBusAway/maglev'},
            {label: 'Maglev wiki', href: 'https://github.com/OneBusAway/maglev/wiki'},
            {label: 'This fork', href: repoUrl},
          ],
        },
      ],
      copyright: `Unofficial learning notes on OneBusAway Maglev. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['go', 'bash', 'json', 'sql'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
