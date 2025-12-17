import type { Metadata } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';
import './globals.scss';
import { ColorProvider } from '@/context/ColorContext';

const manrope = Manrope({
	variable: '--font-manrope',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700', '800'],
});

const playfair = Playfair_Display({
	variable: '--font-playfair',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
	title: 'Argedik Nalbur & Dekorasyon',
	description:
		'Nalbur alışverişi, boya badana ve dekorasyon uygulamalarını tek çatı altında sunan modern bir vitrin.',
	keywords: [
		'nalbur',
		'boya badana',
		'dekorasyon',
		'ustalık',
		'argedik',
		'e-ticaret',
	],
	openGraph: {
		title: 'Argedik Nalbur | Boya Badana & Dekorasyon',
		description:
			'Profesyonel boya badana, dekorasyon ve nalbur alışveriş deneyimini tek sayfada keşfedin.',
		url: 'https://argedik-nalbur.example',
		siteName: 'Argedik Nalbur',
		locale: 'tr_TR',
		type: 'website',
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="tr">
			<body className={`${manrope.variable} ${playfair.variable}`}>
				<ColorProvider>{children}</ColorProvider>
			</body>
		</html>
	);
}
