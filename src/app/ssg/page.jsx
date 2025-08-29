import axios from "axios";
import Link from "next/link";

const PAGE_SIZE = 10;

const getData = async (page = 1) => {
	const limit = PAGE_SIZE;
	const offset = (page - 1) * PAGE_SIZE;
	const response = await axios.get(
		`https://api.spacexdata.com/v3/launches?limit=${limit}&offset=${offset}`
	);
	return response.data;
};

export async function generateStaticParams() {
	const pages = [];
	for (let i = 1; i <= 5; i++) {
		pages.push({ page: i.toString() });
	}
	return pages;
}

export default async function SSGPage({ params }) {
	const page = parseInt(params?.page) || 1;
	const data = await getData(page);

	return (
		<section>
			<h2>SpaceX Launches (SSG)</h2>
			<p className="text-sm text-gray-600 my-10">
				This page is statically generated at build time. The data was fetched
				during the build process.
			</p>
			<ul>
				{data.map((item) => (
					<li
						key={item.flight_number}
						className="flex flex-col gap-2 border-b border-gray-200 p-4"
					>
						<h3>{item.mission_name}</h3>
						<p>{item.launch_date_local}</p>
						<p>{item.launch_site.site_name_long}</p>
					</li>
				))}
			</ul>
			<div className="flex gap-4 mt-4">
				<Link
					href={`/ssg?page=${page - 1}`}
					className={`px-4 py-2 border rounded ${
						page === 1 ? "opacity-50 pointer-events-none" : ""
					}`}
				>
					Previous
				</Link>
				<span>Page {page}</span>
				<Link
					href={`/ssg?page=${page + 1}`}
					className={`px-4 py-2 border rounded ${
						data.length < PAGE_SIZE ? "opacity-50 pointer-events-none" : ""
					}`}
				>
					Next
				</Link>
			</div>
		</section>
	);
}

export const metadata = {
	title: "SpaceX Launches - SSG",
	description: "SpaceX Launches with Static Site Generation",
};
