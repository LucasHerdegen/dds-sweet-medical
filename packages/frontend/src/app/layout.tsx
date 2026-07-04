import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Footer from '@/components/layout/Footer';
import NavBar from '@/components/layout/NavBar';
import { CarritoProvider } from '@/context/carrito';
import { UserProvider } from '@/context/UserContext';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin']
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin']
});

export const metadata: Metadata = {
	title: 'Sweet Medical - Gestion turnos',
	description: 'Plataforma de seguro de salud'
};

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode;
}>)
{
	return (
		<html
			lang='en'
			className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
		>
			<body className='min-h-screen flex flex-col bg-background text-foreground'>
				<UserProvider>
					<CarritoProvider>
						<NavBar />

						<main className='grow container mx-auto p-6'>
							{children}
						</main>
					</CarritoProvider>
				</UserProvider>
				<Footer />
			</body>
		</html>
	);
}
