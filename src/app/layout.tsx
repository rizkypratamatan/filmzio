import ServerProviders from "@/providers/servers";
import type {Metadata} from "next";
import {NextFontWithVariable} from "next/dist/compiled/@next/font";
import {Lato} from "next/font/google";
import React from "react";
import "./globals.css";


const lato: NextFontWithVariable = Lato({
	variable: "--font-lato",
	style: ['normal', 'italic'],
	subsets: ["latin"],
	weight: ['300', '400', '700', '900']
});

export const metadata: Metadata = {
	metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? '/'),
	title: process.env.NEXT_PUBLIC_APP_NAME,
	description: 'Watch free movies & TV shows online. Stream the latest movies and TV shows in HD quality. Watch online instantly, anytime, anywhere - no subscription required. Discover trending films and exclusive content now!',
	keywords: ['free movies', 'watch movies online', 'HD streaming', 'TV shows', 'full movies', 'movie streaming site', 'online cinema', 'watch free films'],
	alternates: {
		canonical: '/'
	},
	openGraph: {
		title: process.env.NEXT_PUBLIC_APP_NAME,
		description: 'Watch free movies & TV shows online. Stream the latest movies and TV shows in HD quality. Watch online instantly, anytime, anywhere - no subscription required. Discover trending films and exclusive content now!',
		url: '/',
		siteName: process.env.NEXT_PUBLIC_APP_NAME,
		images: [
			{
				url: '/images/logo.png',
				width: 1200,
				height: 630,
				alt: 'Rizky Pratama Tan'
			}
		],
		locale: 'en_US',
		type: 'website'
	},
	twitter: {
		card: 'summary_large_image',
		title: process.env.NEXT_PUBLIC_APP_NAME,
		description: 'Watch free movies & TV shows online. Stream the latest movies and TV shows in HD quality. Watch online instantly, anytime, anywhere - no subscription required. Discover trending films and exclusive content now!',
		images: ['/images/logo.png']
	}
};

export default function RootLayout({children}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" data-theme="light">
		<body className={`${lato.variable} antialiased`}>
		<ServerProviders>{children}</ServerProviders>
		</body>
		</html>
	);
}
