import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_PLAYWRIGHT_TEST: {
		public: true,
		description: 'Set to "true" to disable Vercel analytics during tests',
		schema: (value) => value === 'true'
	}
});
