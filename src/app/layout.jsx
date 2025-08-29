// app/layout.js
import "./globals.css";
import Link from "next/link";

export const metadata = {
	title: "Mi Proyecto Next.js",
	description: "Ejemplo con SSR, ISR y CSR",
};

export default function RootLayout({ children }) {
	return (
		<html lang="es">
			<body className="bg-gray-50 w-[80vw] mx-auto">
				<header className="flex flex-col justify-between items-center p-4 mb-10">
					<h1 className="text-2xl font-bold mb-4">
						Modos de Renderizado en Next.js: SSR, CSR, SSG e ISR
					</h1>
					<nav className="flex gap-4">
						<Link
							href="/"
							className="hover:text-blue-500  border-blue-500 border-b-2"
						>
							Home
						</Link>
						<Link
							href="/ssr"
							className="hover:text-blue-500  border-blue-500 border-b-2"
						>
							Example: SSR
						</Link>
						<Link
							href="/ssg"
							className="hover:text-blue-500  border-blue-500 border-b-2"
						>
							Example: SSG
						</Link>
						<Link
							href="/isr"
							className="hover:text-blue-500  border-blue-500 border-b-2"
						>
							Example: ISR
						</Link>
						<Link
							href="/csr"
							className="hover:text-blue-500  border-blue-500 border-b-2"
						>
							Example: CSR
						</Link>
						<Link
							href="/hydration-error"
							className="hover:text-blue-500  border-blue-500 border-b-2"
						>
							Hydration Error
						</Link>
					</nav>
				</header>
				<main>{children}</main>
			</body>
		</html>
	);
}
