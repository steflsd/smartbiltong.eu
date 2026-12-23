import { defineConfig } from 'cf/config';

export default defineConfig({
	// Pinned so a deploy fails instead of landing in another account.
	accountId: '791680030da172a774aca8f9296f6081',
	worker: {
		name: 'smartbiltong',
		compatibilityDate: '2026-12-05',
		assets: {
			notFoundHandling: '404-page',
			htmlHandling: 'auto-trailing-slash',
		},
		domains: ['smartbiltong.eu', 'www.smartbiltong.eu'],
	},
});
