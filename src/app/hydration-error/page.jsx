"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function HydrationErrorPage() {
	const [isClient, setIsClient] = useState(false);
	const [currentTime, setCurrentTime] = useState("");
	const [windowWidth, setWindowWidth] = useState(0);

	// This will cause a hydration error because the server and client render different content
	const [randomNumber, setRandomNumber] = useState(Math.random());

	useEffect(() => {
		setIsClient(true);
		setCurrentTime(new Date().toLocaleTimeString());
		setWindowWidth(window.innerWidth);

		// Update time every second
		const timeInterval = setInterval(() => {
			setCurrentTime(new Date().toLocaleTimeString());
		}, 1000);

		// Update window width on resize
		const handleResize = () => {
			setWindowWidth(window.innerWidth);
		};
		window.addEventListener("resize", handleResize);

		return () => {
			clearInterval(timeInterval);
			window.removeEventListener("resize", handleResize);
		};
	}, []);

	return (
		<section className="p-6">
			<h2 className="text-2xl font-bold mb-4">Hydration Error Example</h2>
			<p className="text-sm text-gray-600 mb-6">
				This page demonstrates common causes of hydration errors in Next.js.
				Open the browser console to see the hydration warnings.
			</p>

			<div className="space-y-6">
				{/* Example 1: Random number causing hydration mismatch */}
				<div className="border border-red-300 bg-red-50 p-4 rounded-lg">
					<h3 className="text-lg font-semibold text-red-800 mb-2">
						❌ Hydration Error Example 1: Random Number
					</h3>
					<p className="text-sm text-red-700 mb-2">
						This causes a hydration error because the server and client generate
						different random numbers:
					</p>
					<pre className="bg-red-100 p-2 rounded text-sm">
						{`const [randomNumber, setRandomNumber] = useState(Math.random());`}
					</pre>
					<p className="mt-2">
						<strong>Random number:</strong> {randomNumber}
					</p>
					<p className="text-xs text-red-600">
						💡 The server renders one number, but the client renders a different
						one!
					</p>
				</div>

				{/* Example 2: Client-only content */}
				<div className="border border-yellow-300 bg-yellow-50 p-4 rounded-lg">
					<h3 className="text-lg font-semibold text-yellow-800 mb-2">
						⚠️ Hydration Error Example 2: Client-Only Content
					</h3>
					<p className="text-sm text-yellow-700 mb-2">
						This can cause hydration errors if not handled properly:
					</p>
					<pre className="bg-yellow-100 p-2 rounded text-sm">
						{`{isClient && <div>This only renders on client</div>}`}
					</pre>
					{isClient && (
						<div className="mt-2 p-2 bg-green-100 rounded">
							✅ This content only renders on the client side
						</div>
					)}
					{!isClient && (
						<div className="mt-2 p-2 bg-gray-100 rounded">
							⏳ Loading... (server-side)
						</div>
					)}
				</div>

				{/* Example 3: Window object access */}
				<div className="border border-blue-300 bg-blue-50 p-4 rounded-lg">
					<h3 className="text-lg font-semibold text-blue-800 mb-2">
						🔧 Proper Solution: Safe Client-Side Rendering
					</h3>
					<p className="text-sm text-blue-700 mb-2">
						This is the correct way to handle client-only data:
					</p>
					<pre className="bg-blue-100 p-2 rounded text-sm">
						{`const [currentTime, setCurrentTime] = useState('');
useEffect(() => {
  setCurrentTime(new Date().toLocaleTimeString());
}, []);`}
					</pre>
					<div className="mt-2 space-y-2">
						<p>
							<strong>Current time:</strong> {currentTime || "Loading..."}
						</p>
						<p>
							<strong>Window width:</strong> {windowWidth || "Loading..."}px
						</p>
					</div>
				</div>

				{/* Example 4: Conditional rendering based on client state */}
				<div className="border border-green-300 bg-green-50 p-4 rounded-lg">
					<h3 className="text-lg font-semibold text-green-800 mb-2">
						✅ Best Practice: Conditional Rendering
					</h3>
					<p className="text-sm text-green-700 mb-2">
						Always provide a fallback for server-side rendering:
					</p>
					<pre className="bg-green-100 p-2 rounded text-sm">
						{`{isClient ? (
  <div>Client-side content</div>
) : (
  <div>Server-side fallback</div>
)}`}
					</pre>
					<div className="mt-2">
						{isClient ? (
							<div className="p-2 bg-green-200 rounded">
								✅ Now rendering on client side
							</div>
						) : (
							<div className="p-2 bg-gray-200 rounded">
								⏳ Server-side fallback
							</div>
						)}
					</div>
				</div>
			</div>

			<div className="mt-8 p-4 bg-gray-100 rounded-lg">
				<h3 className="text-lg font-semibold mb-2">
					How to Fix Hydration Errors:
				</h3>
				<ul className="list-disc list-inside space-y-1 text-sm">
					<li>
						Use <code>useEffect</code> for client-only code
					</li>
					<li>Provide fallbacks for server-side rendering</li>
					<li>
						Avoid using <code>Math.random()</code>, <code>Date.now()</code>{" "}
						directly in initial state
					</li>
					<li>
						Use <code>suppressHydrationWarning</code> for intentional mismatches
					</li>
					<li>
						Consider using <code>dynamic</code> imports with{" "}
						<code>ssr: false</code>
					</li>
				</ul>
			</div>

			<div className="mt-6 space-x-4">
				<Link
					href="/hydration-error/advanced"
					className="text-blue-500 hover:text-blue-700 underline"
				>
					Advanced Hydration Errors →
				</Link>
				<Link href="/" className="text-blue-500 hover:text-blue-700 underline">
					← Back to Home
				</Link>
			</div>
		</section>
	);
}
