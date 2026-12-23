// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://smartbiltong.eu',
	integrations: [
		starlight({
			title: 'SmartBiltong',
			description:
				'An open-source biltong dryer for the IKEA SAMLA 65 L box: stainless hanging rods, adjustable-speed ventilation and an optional Home Assistant upgrade.',
			customCss: ['./src/styles/custom.css'],
			head: [
				{
					tag: 'meta',
					attrs: { property: 'og:image', content: 'https://smartbiltong.eu/og-image.png' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image:width', content: '1200' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image:height', content: '630' },
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:image:alt',
						content: 'SmartBiltong open-source biltong dryer built in an IKEA SAMLA 65 L box',
					},
				},
				{
					tag: 'meta',
					attrs: { name: 'twitter:image', content: 'https://smartbiltong.eu/og-image.png' },
				},
			],
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/steflsd/smartbiltong.eu',
				},
			],
			components: {
				Header: './src/components/Header.astro',
				Hero: './src/components/Hero.astro',
				Sidebar: './src/components/Sidebar.astro',
				Footer: './src/components/Footer.astro',
			},
			lastUpdated: false,
			sidebar: [
				{
					label: 'Build guide (Open)',
					items: [
						{ label: 'Before you start', slug: 'guide' },
						{ label: 'Parts list', slug: 'guide/parts' },
						{ label: '1. Hanging rods', slug: 'guide/rods' },
						{ label: '2. Ventilation cutouts', slug: 'guide/cutouts' },
						{ label: '3. Mounting the vents', slug: 'guide/vent-assembly' },
						{
							label: '4. Fan control',
							slug: 'guide/fan-control',
							badge: { text: 'Provisional', variant: 'caution' },
						},
						{
							label: '5. Hooks & tray',
							slug: 'guide/hooks',
							badge: { text: 'Provisional', variant: 'caution' },
						},
						{
							label: 'Adding Connect',
							slug: 'guide/connect',
							badge: { text: 'Provisional', variant: 'caution' },
						},
					],
				},
				{
					label: 'Project',
					collapsed: true,
					items: [
						{ label: 'Design', slug: 'docs/design' },
						{ label: 'Food safety', slug: 'docs/food-safety' },
						{ label: 'Electronics', slug: 'docs/electronics' },
						{ label: 'Build log', slug: 'docs/build-log' },
						{ label: 'Licensing', slug: 'docs/licensing' },
					],
				},
			],
		}),
	],
});
