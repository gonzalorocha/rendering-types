"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

const PAGE_SIZE = 10;

const getData = async (page = 1) => {
	const limit = PAGE_SIZE;
	const offset = (page - 1) * PAGE_SIZE;
	const response = await axios.get(
		`https://api.spacexdata.com/v3/launches?limit=${limit}&offset=${offset}`
	);
	return response.data;
};

export default function Home() {
	const searchParams = useSearchParams();
	const router = useRouter();
	const page = parseInt(searchParams.get("page")) || 1;

	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		setLoading(true);
		getData(page).then((res) => {
			setData(res);
			setLoading(false);
		});
	}, [page]);

	if (loading) {
		return <div>Loading...</div>;
	}

	return (
		<section>
			<p>
				Este es un ejemplo de un componente CSR (Client Side Rendering) que
				utiliza el hook useSearchParams para obtener los parámetros de la URL.
			</p>
			<h2>SpaceX Launches (CSR)</h2>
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
					href={`/?page=${page - 1}`}
					className={`px-4 py-2 border rounded ${
						page === 1 ? "opacity-50 pointer-events-none" : ""
					}`}
					scroll={false}
				>
					Previous
				</Link>
				<span>Page {page}</span>
				<Link
					href={`/?page=${page + 1}`}
					className={`px-4 py-2 border rounded ${
						data.length < PAGE_SIZE ? "opacity-50 pointer-events-none" : ""
					}`}
					scroll={false}
				>
					Next
				</Link>
			</div>
		</section>
	);
}
