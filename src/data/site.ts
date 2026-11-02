export const site = {
  name: 'Jace Li',
  tagline: 'Software, design & a little curiosity.',
  title: 'Jace Li — A personal space',
  url: 'https://jace.li',
  description:
    'A small corner of the internet for software, notes, and a little curiosity. The personal website of Jace Li.',
  email: 'jace@ashwit.com',
  team: {
    name: 'Ashwit',
    url: 'https://ashwit.com',
    description:
      'an independent software studio building useful, dependable software.',
  },
  intro:
    'I make useful software and care about the details that make it feel simple. Here you’ll find what I’m building and a few things I’ve learned along the way.',
}

export const projects = [
  {
    slug: 'vorgrid',
    name: 'Vorgrid',
    href: 'https://vorgrid.com',
    logo: '/brand/vorgrid.webp',
    description:
      'A local, geometry-first workbench for managing 3D printing assets, model structure, print-setting versions, and workflows.',
  },
] as const

export const socialLinks = [
  {
    label: 'X',
    href: 'https://x.com/joyfunc',
    accessibleLabel: 'Jace Li on X',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/jace-li',
    accessibleLabel: 'Jace Li on GitHub',
  },
  {
    label: 'Email',
    href: `mailto:${site.email}`,
    accessibleLabel: `Email ${site.email}`,
  },
] as const
