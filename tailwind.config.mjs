/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: '#FF6B6B', // Soft Red
				secondary: '#4ECDC4', // Sky Blue
				accent: '#FFE66D', // Sunshine Yellow
				base: '#F7F9F9', // Cream White
				ocean: '#00B4D8', // Deep Sky Blue
			},
			fontFamily: {
				sans: ['"M PLUS Rounded 1c"', 'sans-serif'],
			},
			borderRadius: {
				'4xl': '2rem',
				'5xl': '2.5rem',
			},
			animation: {
				'cloud-flow': 'cloud-flow 60s linear infinite',
				'cloud-flow-reverse': 'cloud-flow-reverse 70s linear infinite',
				'spin-slow': 'spin 20s linear infinite',
				'twinkle': 'twinkle 4s ease-in-out infinite',
			},
			keyframes: {
				'cloud-flow': {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(100vw)' },
				},
				'cloud-flow-reverse': {
					'0%': { transform: 'translateX(100vw)' },
					'100%': { transform: 'translateX(-100%)' },
				},
				'twinkle': {
					'0%, 100%': { opacity: 0.3, transform: 'scale(1)' },
					'50%': { opacity: 1, transform: 'scale(1.2)' },
				}
			}
		},
	},
	plugins: [require('@tailwindcss/typography')],
}
