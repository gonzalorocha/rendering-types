"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdvancedHydrationErrorPage() {
	const [isClient, setIsClient] = useState(false);
	const [userAgent, setUserAgent] = useState("");
	const [localStorageValue, setLocalStorageValue] = useState("");

	// Multiple hydration error examples
	const [serverTime] = useState(new Date().toISOString()); // This will be different on server vs client
	const [clientTime, setClientTime] = useState("");

	useEffect(() => {
		setIsClient(true);
		setClientTime(new Date().toISOString());
		setUserAgent(navigator.userAgent);

		// Access localStorage (only available on client)
		const stored = localStorage.getItem("test-key") || "No value stored";
		setLocalStorageValue(stored);
	}, []);

	return (
		<section className="p-6">
			<h2 className="text-2xl font-bold mb-4">
				Advanced Hydration Error Examples
			</h2>
			<p className="text-sm text-gray-600 mb-6">
				This page demonstrates more complex hydration error scenarios. Check the
				browser console for detailed error messages.
			</p>

			<div className="space-y-6">
				{/* Example 1: Date/Time differences */}
				<div className="border border-red-300 bg-red-50 p-4 rounded-lg">
					<h3 className="text-lg font-semibold text-red-800 mb-2">
						❌ Time-Based Hydration Error
					</h3>
					<p className="text-sm text-red-700 mb-2">
						Server and client generate different timestamps:
					</p>
					<div className="space-y-2">
						<p>
							<strong>Server time (initial):</strong> {serverTime}
						</p>
						<p>
							<strong>Client time (updated):</strong>{" "}
							{clientTime || "Loading..."}
						</p>
					</div>
					<pre className="bg-red-100 p-2 rounded text-sm mt-2">
						{`// ❌ This causes hydration error
const [serverTime] = useState(new Date().toISOString());

// ✅ This is the correct approach
const [clientTime, setClientTime] = useState('');
useEffect(() => {
  setClientTime(new Date().toISOString());
}, []);`}
					</pre>
				</div>

				{/* Example 2: Browser-specific APIs */}
				<div className="border border-orange-300 bg-orange-50 p-4 rounded-lg">
					<h3 className="text-lg font-semibold text-orange-800 mb-2">
						⚠️ Browser API Access Error
					</h3>
					<p className="text-sm text-orange-700 mb-2">
						Accessing browser APIs during render:
					</p>
					<div className="space-y-2">
						<p>
							<strong>User Agent:</strong> {userAgent || "Loading..."}
						</p>
						<p>
							<strong>LocalStorage Value:</strong>{" "}
							{localStorageValue || "Loading..."}
						</p>
					</div>
					<pre className="bg-orange-100 p-2 rounded text-sm mt-2">
						{`// ❌ This will cause hydration error
const userAgent = navigator.userAgent; // Only available on client

// ✅ This is the correct approach
const [userAgent, setUserAgent] = useState('');
useEffect(() => {
  setUserAgent(navigator.userAgent);
}, []);`}
					</pre>
				</div>

				{/* Example 3: Conditional rendering with different content */}
				<div className="border border-purple-300 bg-purple-50 p-4 rounded-lg">
					<h3 className="text-lg font-semibold text-purple-800 mb-2">
						🔄 Conditional Content Mismatch
					</h3>
					<p className="text-sm text-purple-700 mb-2">
						Different content rendered on server vs client:
					</p>
					<div className="mt-2">
						{isClient ? (
							<div className="p-2 bg-green-200 rounded">
								✅ Client-side content: Interactive and dynamic
							</div>
						) : (
							<div className="p-2 bg-gray-200 rounded">
								⏳ Server-side content: Static placeholder
							</div>
						)}
					</div>
					<pre className="bg-purple-100 p-2 rounded text-sm mt-2">
						{`// This pattern can cause hydration errors if not handled carefully
{isClient ? (
  <div>Client content</div>
) : (
  <div>Server content</div>
)}`}
					</pre>
				</div>

				{/* Example 4: Suppress hydration warning */}
				<div className="border border-blue-300 bg-blue-50 p-4 rounded-lg">
					<h3 className="text-lg font-semibold text-blue-800 mb-2">
						🔧 Suppressing Hydration Warnings
					</h3>
					<p className="text-sm text-blue-700 mb-2">
						When you intentionally want different server/client content:
					</p>
					<div className="mt-2">
						<div suppressHydrationWarning={true}>
							<strong>Current time (suppressed warning):</strong>{" "}
							{new Date().toLocaleTimeString()}
						</div>
					</div>
					<pre className="bg-blue-100 p-2 rounded text-sm mt-2">
						{`// Use suppressHydrationWarning for intentional mismatches
<div suppressHydrationWarning={true}>
  {new Date().toLocaleTimeString()}
</div>`}
					</pre>
				</div>

				{/* Example 5: Dynamic imports to avoid hydration */}
				<div className="border border-green-300 bg-green-50 p-4 rounded-lg">
					<h3 className="text-lg font-semibold text-green-800 mb-2">
						✅ Dynamic Import Solution
					</h3>
					<p className="text-sm text-green-700 mb-2">
						Using dynamic imports to load client-only components:
					</p>
					<pre className="bg-green-100 p-2 rounded text-sm">
						{`// In your component file
import dynamic from 'next/dynamic';

const ClientOnlyComponent = dynamic(() => import('./ClientComponent'), {
  ssr: false, // This prevents server-side rendering
  loading: () => <div>Loading...</div>
});

// Usage
<ClientOnlyComponent />`}
					</pre>
				</div>
			</div>

			<div className="mt-8 p-4 bg-gray-100 rounded-lg">
				<h3 className="text-lg font-semibold mb-2">
					Common Hydration Error Causes:
				</h3>
				<ul className="list-disc list-inside space-y-1 text-sm">
					<li>
						<strong>Time-based content:</strong> <code>Date.now()</code>,{" "}
						<code>new Date()</code>
					</li>
					<li>
						<strong>Random values:</strong> <code>Math.random()</code>,{" "}
						<code>crypto.randomUUID()</code>
					</li>
					<li>
						<strong>Browser APIs:</strong> <code>window</code>,{" "}
						<code>document</code>, <code>localStorage</code>
					</li>
					<li>
						<strong>User-specific data:</strong> User preferences,
						authentication state
					</li>
					<li>
						<strong>Third-party scripts:</strong> Analytics, ads, external
						widgets
					</li>
				</ul>
			</div>

			<div className="mt-6 space-x-4">
				<Link
					href="/hydration-error"
					className="text-blue-500 hover:text-blue-700 underline"
				>
					← Basic Hydration Errors
				</Link>
				<Link href="/" className="text-blue-500 hover:text-blue-700 underline">
					← Back to Home
				</Link>
			</div>
		</section>
	);
}
