import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '3d7'),
    exact: true
  },
  {
    path: '/',
    component: ComponentCreator('/', '3f2'),
    routes: [
      {
        path: '/',
        component: ComponentCreator('/', '334'),
        routes: [
          {
            path: '/',
            component: ComponentCreator('/', '48e'),
            routes: [
              {
                path: '/introduction/philosophy',
                component: ComponentCreator('/introduction/philosophy', 'c7d'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/introduction/welcome',
                component: ComponentCreator('/introduction/welcome', '2cc'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/setup/hardware',
                component: ComponentCreator('/setup/hardware', 'd18'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/setup/install',
                component: ComponentCreator('/setup/install', 'bf1'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/setup/preinstall',
                component: ComponentCreator('/setup/preinstall', 'c03'),
                exact: true,
                sidebar: "docs"
              },
              {
                path: '/',
                component: ComponentCreator('/', '280'),
                exact: true,
                sidebar: "docs"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
