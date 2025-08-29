import React from "react";
import Link from "next/link";

export default function Home() {
	return (
		<main style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
			<p className="text-lg">
				Cuando usás Next.js 14+ con App Router, algo clave es decidir dónde
				llamar a los endpoints:
				<br />
				<strong>¿Lo hacemos en el servidor (SSR, RSC, SSG, ISR)?</strong>
				<br />
				<strong>
					¿O lo hacemos en el cliente (CSR con <code>useEffect</code>)?
				</strong>
				<br />
				<br />
				La elección impacta en el SEO, el rendimiento y hasta en la seguridad.
				Veamos todo con ejemplos.
			</p>
			<h2 className="text-2xl py-4 text-center ">
				Modos de renderizado en Next.js
			</h2>
			<p className="text-lg">
				Next.js ofrece varios modos de renderizado para adaptarse a diferentes
				necesidades de tu aplicación. A continuación, un resumen de los
				principales conceptos, con definiciones y enlaces a la documentación
				oficial:
			</p>
			<ul style={{ marginBottom: 24 }}>
				<li style={{ marginBottom: 12 }}>
					<strong>SSR (Server Side Rendering):</strong> El contenido de la
					página se genera en el servidor en cada request. Ideal para SEO y
					contenido dinámico que cambia frecuentemente.{" "}
					<a
						href="https://nextjs.org/docs/pages/building-your-application/rendering/server-side-rendering"
						target="_blank"
						rel="noopener noreferrer"
						style={{ color: "#4FC3F7" }}
					>
						Ver doc oficial
					</a>
					.
				</li>
				<li style={{ marginBottom: 12 }}>
					<strong>RSC (React Server Components):</strong> Permite renderizar
					componentes de React en el servidor, enviando solo el resultado al
					cliente. Así, puedes tener lógica y acceso a datos en el servidor,
					pero con una experiencia de desarrollo similar a React tradicional.{" "}
					<a
						href="https://nextjs.org/docs/app/building-your-application/rendering/server-components"
						target="_blank"
						rel="noopener noreferrer"
						style={{ color: "#4FC3F7" }}
					>
						Ver doc oficial
					</a>
					.
				</li>
				<li style={{ marginBottom: 12 }}>
					<strong>SSG (Static Site Generation):</strong> Las páginas se generan
					como archivos HTML estáticos en tiempo de build (compilación). Son
					súper rápidas y pueden ser servidas desde un CDN. Ideal para contenido
					que no cambia seguido.{" "}
					<a
						href="https://nextjs.org/docs/pages/building-your-application/rendering/static-site-generation"
						target="_blank"
						rel="noopener noreferrer"
						style={{ color: "#4FC3F7" }}
					>
						Ver doc oficial
					</a>
					.
				</li>
				<li style={{ marginBottom: 12 }}>
					<strong>ISR (Incremental Static Regeneration):</strong> Permite
					actualizar páginas estáticas después del build, sin tener que
					reconstruir todo el sitio. Next.js puede regenerar páginas en segundo
					plano cuando llegan nuevas visitas, combinando lo mejor de SSG y SSR.{" "}
					<a
						href="https://nextjs.org/docs/pages/building-your-application/rendering/incremental-static-regeneration"
						target="_blank"
						rel="noopener noreferrer"
						style={{ color: "#4FC3F7" }}
					>
						Ver doc oficial
					</a>
					.
				</li>
			</ul>
			<h2 className="text-2xl py-4 text-center ">
				Documentación Detallada de Rendering Types
			</h2>
			<div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
				<h3 className="text-lg font-semibold text-yellow-800 mb-2">
					⚠️ Hydration Errors - A Common Challenge
				</h3>
				<p className="text-sm text-yellow-700 mb-2">
					When using SSR, SSG, or ISR with client-side interactivity, you may
					encounter hydration errors. These occur when the server-rendered HTML
					doesn't match what React expects on the client.
				</p>
				<p className="text-sm text-yellow-700 mb-3">
					<strong>Common causes:</strong> Random values, time-based content,
					browser APIs, user-specific data
				</p>
				<Link
					href="/hydration-error"
					className="inline-block bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 text-sm"
				>
					View Hydration Error Examples →
				</Link>
			</div>
			<h3 className="text-xl py-3 text-blue-500">
				1. SSR (Server-Side Rendering)
			</h3>
			<p>
				En SSR, el servidor hace el fetch de datos antes de renderizar el HTML.
				<br />
				Esto significa que el navegador recibe la página lista, con todo el
				contenido, lo cual es excelente para SEO y para que el usuario vea algo
				de inmediato.
			</p>
			<h4>Características principales:</h4>
			<ul>
				<li>
					<strong>Renderizado:</strong> Se ejecuta en el servidor en cada
					request
				</li>
				<li>
					<strong>Datos:</strong> Se obtienen en el servidor antes de enviar el
					HTML
				</li>
				<li>
					<strong>SEO:</strong> Excelente - los motores de búsqueda ven
					contenido completo
				</li>
				<li>
					<strong>Performance:</strong> Rápido para el usuario final
				</li>
				<li>
					<strong>Seguridad:</strong> Tokens y datos sensibles se mantienen en
					el servidor
				</li>
			</ul>
			<h4>Ventajas:</h4>
			<ul>
				<li>
					Google ve el contenido listo, no necesita esperar a que cargue el JS
				</li>
				<li>Mejor SEO y indexación</li>
				<li>Contenido visible inmediatamente</li>
				<li>Datos sensibles protegidos</li>
			</ul>
			<h4>Desventajas:</h4>
			<ul>
				<li>Cada request hace una llamada al servidor/API</li>
				<li>Mayor carga en el servidor</li>
				<li>Tiempo de respuesta puede ser más lento</li>
				<li>No es ideal para contenido que cambia muy frecuentemente</li>
			</ul>
			<h4>Casos de uso ideales:</h4>
			<ul>
				<li>Blogs y sitios de noticias</li>
				<li>E-commerce con catálogos dinámicos</li>
				<li>Landing pages que requieren SEO</li>
				<li>Aplicaciones que necesitan datos en tiempo real</li>
			</ul>
			<h3 className="text-xl py-3 text-green-500">
				2. SSG (Static Site Generation)
			</h3>
			<p>
				Las páginas se generan como archivos HTML estáticos en tiempo de build
				(compilación). Son súper rápidas y pueden ser servidas desde un CDN.
				Ideal para contenido que no cambia seguido.
			</p>
			<h4>Características principales:</h4>
			<ul>
				<li>
					<strong>Renderizado:</strong> Se ejecuta en tiempo de build
				</li>
				<li>
					<strong>Datos:</strong> Se obtienen durante el proceso de build
				</li>
				<li>
					<strong>SEO:</strong> Excelente - HTML estático fácilmente indexable
				</li>
				<li>
					<strong>Performance:</strong> Extremadamente rápido - se sirve desde
					CDN
				</li>
				<li>
					<strong>Seguridad:</strong> Seguro para contenido público
				</li>
			</ul>
			<h4>Ventajas:</h4>
			<ul>
				<li>Velocidad de carga excepcional</li>
				<li>Excelente SEO</li>
				<li>Bajo costo de hosting (CDN)</li>
				<li>Alta disponibilidad</li>
				<li>Escalabilidad automática</li>
			</ul>
			<h4>Desventajas:</h4>
			<ul>
				<li>Contenido estático hasta el próximo build</li>
				<li>No es ideal para contenido dinámico</li>
				<li>Requiere rebuild para actualizaciones</li>
				<li>No es adecuado para datos personalizados por usuario</li>
			</ul>
			<h4>Casos de uso ideales:</h4>
			<ul>
				<li>Documentación técnica</li>
				<li>Blogs con contenido estable</li>
				<li>Sitios corporativos</li>
				<li>Portfolios</li>
				<li>Landing pages estáticas</li>
			</ul>
			<h3 className="text-xl py-3 text-purple-500">
				3. ISR (Incremental Static Regeneration)
			</h3>
			<p>
				Permite actualizar páginas estáticas después del build, sin tener que
				reconstruir todo el sitio. Next.js puede regenerar páginas en segundo
				plano cuando llegan nuevas visitas, combinando lo mejor de SSG y SSR.
			</p>
			<h4>Características principales:</h4>
			<ul>
				<li>
					<strong>Renderizado:</strong> Se ejecuta en build + revalidación
					periódica
				</li>
				<li>
					<strong>Datos:</strong> Se obtienen en build y se actualizan según
					revalidate
				</li>
				<li>
					<strong>SEO:</strong> Excelente - mantiene beneficios de SSG
				</li>
				<li>
					<strong>Performance:</strong> Muy rápido - combina velocidad de SSG
					con frescura
				</li>
				<li>
					<strong>Seguridad:</strong> Seguro - regeneración en servidor
				</li>
			</ul>
			<h4>Ventajas:</h4>
			<ul>
				<li>Combina velocidad de SSG con frescura de datos</li>
				<li>Excelente SEO</li>
				<li>Actualizaciones automáticas sin rebuild completo</li>
				<li>Configuración flexible de revalidación</li>
				<li>Ideal para contenido que cambia ocasionalmente</li>
			</ul>
			<h4>Desventajas:</h4>
			<ul>
				<li>Complejidad adicional en configuración</li>
				<li>Puede haber contenido desactualizado durante revalidación</li>
				<li>Requiere servidor para regeneración</li>
				<li>No es ideal para datos en tiempo real</li>
			</ul>
			<h4>Casos de uso ideales:</h4>
			<ul>
				<li>E-commerce con catálogos que cambian ocasionalmente</li>
				<li>Blogs con actualizaciones periódicas</li>
				<li>Sitios de noticias con contenido estable</li>
				<li>Aplicaciones con datos que cambian infrecuentemente</li>
			</ul>
			<h3 className="text-xl py-3 text-orange-500">
				4. CSR (Client-Side Rendering)
			</h3>
			<p>
				En CSR, el servidor envía un HTML vacío y el navegador hace el fetch de
				los datos. Esto es útil para datos dinámicos o privados, pero Google no
				ve nada al principio, por lo que el SEO puede verse afectado.
			</p>
			<h4>Características principales:</h4>
			<ul>
				<li>
					<strong>Renderizado:</strong> Se ejecuta en el navegador del cliente
				</li>
				<li>
					<strong>Datos:</strong> Se obtienen después de que la página carga
				</li>
				<li>
					<strong>SEO:</strong> Limitado - contenido no visible inicialmente
				</li>
				<li>
					<strong>Performance:</strong> Variable - depende de la complejidad de
					la app
				</li>
				<li>
					<strong>Seguridad:</strong> Requiere cuidado con datos sensibles
				</li>
			</ul>
			<h4>Ventajas:</h4>
			<ul>
				<li>Ideal para datos personalizados por usuario</li>
				<li>Alta interactividad desde el inicio</li>
				<li>Experiencias dinámicas y ricas</li>
				<li>Filtros, búsquedas y gráficos en tiempo real</li>
				<li>No requiere servidor para renderizado</li>
			</ul>
			<h4>Desventajas:</h4>
			<ul>
				<li>SEO limitado - contenido no visible para bots</li>
				<li>Flash de pantalla en blanco durante carga</li>
				<li>Datos sensibles pueden exponerse si no se cuida</li>
				<li>Tiempo inicial de carga más lento</li>
				<li>No es ideal para contenido público</li>
			</ul>
			<h4>Casos de uso ideales:</h4>
			<ul>
				<li>Dashboards de usuario</li>
				<li>Aplicaciones de administración</li>
				<li>Herramientas interactivas</li>
				<li>APIs que requieren autenticación</li>
				<li>Contenido personalizado por usuario</li>
			</ul>
			<h2 className="text-2xl py-4 text-center ">
				Llamada en el cliente (CSR)
			</h2>
			<p>
				En CSR, el servidor envía un HTML vacío y el navegador hace el fetch de
				los datos.
				<br />
				Esto es útil para datos dinámicos o privados, pero Google no ve nada al
				principio, por lo que el SEO puede verse afectado.
			</p>
			<p>
				<strong>Ejemplo con Contentful (CSR)</strong>
			</p>
			<ul>
				<li>
					<strong>Ventaja:</strong> Ideal para datos personalizados (por
					ejemplo, un dashboard de usuario).
				</li>
				<li>
					<strong>Desventaja:</strong> El contenido aparece después, y puede
					haber un “flash” de pantalla en blanco mientras carga.
				</li>
			</ul>
			<h2 className="text-2xl py-4 text-center ">
				Comparación: ¿Qué cambia entre SSR y CSR?
			</h2>
			<p>Pensemos en una misma página de blog que obtiene datos de Prismic.</p>
			<h3>SSR:</h3>
			<ul>
				<li>El fetch se hace una sola vez en el servidor.</li>
				<li>
					Cuando el navegador recibe la página, el contenido ya está
					renderizado.
				</li>
				<li>Google puede indexar el contenido inmediatamente.</li>
				<li>
					Si hay 1000 usuarios al mismo tiempo, el servidor hace 1000 fetchs.
				</li>
			</ul>
			<h3>CSR:</h3>
			<ul>
				<li>El HTML llega vacío.</li>
				<li>Cada navegador hace su propio fetch al CMS.</li>
				<li>
					Google ve una página vacía hasta que el JS carga (malo para SEO).
				</li>
				<li>Carga inicial más lenta.</li>
			</ul>
			<p>
				<strong>Ejemplo práctico:</strong>
				<br />
				Un blog con 1000 visitas/hora usando SSR hará 1000 llamadas al CMS.
				<br />
				Con CSR, cada navegador hace su propia llamada (también 1000), pero el
				usuario ve un “loading” al principio.
			</p>
			<h2 className="text-2xl py-4 text-center ">
				Comparación con APIs personalizadas
			</h2>
			<h3>Llamada desde el servidor (más segura)</h3>
			<p>
				Acá, el token de la API queda oculto porque la llamada se hace en el
				servidor.
			</p>
			<h3>Llamada desde el cliente (menos segura)</h3>
			<p>
				Si la API necesita una API Key secreta, no conviene llamarla desde el
				cliente (se expone en el frontend).
			</p>
			<h2 className="text-2xl py-4 text-center ">
				¿Cuándo usar SSR y cuándo CSR?
			</h2>
			<h3>Usar SSR cuando:</h3>
			<ul>
				<li>El contenido debe estar optimizado para SEO (blogs, landings).</li>
				<li>El contenido viene de un CMS como Prismic o Contentful.</li>
				<li>Querés proteger datos sensibles.</li>
			</ul>
			<h3>Usar CSR cuando:</h3>
			<ul>
				<li>El contenido depende del usuario (paneles, historiales).</li>
				<li>Hacés filtros, búsquedas o gráficos en tiempo real.</li>
				<li>El SEO no es necesario.</li>
			</ul>
			<h2 className="text-2xl py-4 text-center ">Comparativa final</h2>
			<table
				border="1"
				cellPadding="6"
				style={{
					borderCollapse: "collapse",
					marginTop: 16,
					width: "100%",
					background: "#181818", // dark gray for table
					color: "#f1f1f1", // light text
					border: "1px solid",
				}}
			>
				<thead>
					<tr>
						<th style={{ border: "1px solid", padding: "10px" }}>
							Característica
						</th>
						<th style={{ border: "1px solid", padding: "10px" }}>SSR</th>
						<th style={{ border: "1px solid", padding: "10px" }}>CSR</th>
						<th style={{ border: "1px solid", padding: "10px" }}>SSG</th>
						<th style={{ border: "1px solid", padding: "10px" }}>ISR</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td style={{ border: "1px solid", padding: "10px" }}>SEO</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Excelente
							<br />
							El contenido se entrega ya renderizado, lo que permite a los
							motores de búsqueda indexar fácilmente la página.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Muy bajo
							<br />
							El contenido se genera en el navegador, por lo que los bots pueden
							no ver nada útil inicialmente.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Excelente
							<br />
							El HTML estático se genera en build y es fácilmente indexable por
							buscadores.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Excelente
							<br />
							El HTML estático se regenera automáticamente, manteniendo el SEO
							actualizado.
						</td>
					</tr>
					<tr>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Tiempo inicial
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Rápido (HTML listo)
							<br />
							El usuario recibe el HTML ya armado, por lo que ve contenido casi
							al instante.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Lento (espera datos)
							<br />
							El usuario ve una pantalla vacía o un loader mientras se descarga
							y ejecuta el JS.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Muy rápido
							<br />
							El HTML ya está generado y se sirve desde un CDN.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Muy rápido
							<br />
							El HTML se sirve estático y se regenera en segundo plano si es
							necesario.
						</td>
					</tr>
					<tr>
						<td style={{ border: "1px solid", padding: "10px" }}>Seguridad</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Tokens ocultos
							<br />
							Datos sensibles (como tokens) pueden mantenerse en el servidor y
							nunca llegan al cliente.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Tokens visibles (si no se cuida)
							<br />
							Si no se toman precauciones, datos sensibles pueden quedar
							expuestos en el navegador.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Seguro (si no hay datos sensibles)
							<br />
							No se exponen tokens si el contenido es público y estático.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Seguro (si no hay datos sensibles)
							<br />
							El contenido se regenera en el servidor, sin exponer datos
							privados.
						</td>
					</tr>
					<tr>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Interactividad
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Limitada (requiere JS adicional)
							<br />
							La página es estática al principio; la interactividad llega cuando
							el JS se descarga y ejecuta.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Muy alta
							<br />
							La app es completamente interactiva desde el inicio, permitiendo
							experiencias ricas y dinámicas.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Limitada (requiere JS adicional)
							<br />
							El HTML es estático, la interactividad llega cuando el JS se
							descarga.
						</td>
						<td style={{ border: "1px solid", padding: "10px" }}>
							Limitada (requiere JS adicional)
							<br />
							La interactividad depende del JS, pero el contenido puede
							actualizarse automáticamente.
						</td>
					</tr>
				</tbody>
			</table>
			<p className="py-2">
				<strong>SEO:</strong>
				Search Engine Optimization, es la optimización para los motores de
				búsqueda.
			</p>
			<p className="py-2">
				<strong>Tiempo inicial:</strong>
				Se refiere al tiempo que tarda en cargar la página.
			</p>{" "}
			<p className="py-2">
				<strong>Seguridad:</strong>
				Se refiere a la protección de los datos sensibles.
			</p>{" "}
			<p className="py-2">
				<strong>Interactividad:</strong>
				Se refiere a la capacidad de una página web para responder de manera
				dinámica a las acciones del usuario, como hacer clic en botones,
				completar formularios, ver animaciones, actualizar datos en tiempo real,
				etc.
			</p>
			<h2 className="text-2xl py-4 text-center ">
				Implementación y Ejemplos Prácticos
			</h2>
			<h3 className="text-xl py-3 text-blue-500">Ejemplos de Código</h3>
			<h4>SSR - Server-Side Rendering:</h4>
			<pre className="bg-gray-800 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
				{`// app/ssr/page.jsx
export default async function SSRPage({ searchParams }) {
  const page = parseInt(searchParams?.page) || 1;
  const data = await getData(page); // Fetch en el servidor
  
  return (
    <div>
      <h1>Contenido renderizado en servidor</h1>
      {data.map(item => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
}`}
			</pre>
			<h4>SSG - Static Site Generation:</h4>
			<pre className="bg-gray-800 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
				{`// app/ssg/page.jsx
export async function generateStaticParams() {
  // Genera páginas en build time
  return [
    { page: '1' },
    { page: '2' },
    { page: '3' }
  ];
}

export default async function SSGPage({ params }) {
  const data = await getData(params.page); // Fetch en build time
  
  return (
    <div>
      <h1>Contenido estático generado</h1>
      {data.map(item => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
}`}
			</pre>
			<h4>ISR - Incremental Static Regeneration:</h4>
			<pre className="bg-gray-800 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
				{`// app/isr/page.jsx
export async function generateStaticParams() {
  return [
    { page: '1' },
    { page: '2' }
  ];
}

export default async function ISRPage({ params }) {
  const data = await getData(params.page);
  
  return (
    <div>
      <h1>Contenido con revalidación automática</h1>
      {data.map(item => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
}

export const revalidate = 60; // Revalida cada 60 segundos`}
			</pre>
			<h4>CSR - Client-Side Rendering:</h4>
			<pre className="bg-gray-800 text-green-400 p-4 rounded-lg overflow-x-auto text-sm">
				{`// app/csr/page.jsx
'use client';

import { useState, useEffect } from 'react';

export default function CSRPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('/api/data');
      const result = await response.json();
      setData(result);
      setLoading(false);
    };
    
    fetchData();
  }, []);
  
  if (loading) return <div>Cargando...</div>;
  
  return (
    <div>
      <h1>Contenido renderizado en cliente</h1>
      {data.map(item => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
}`}
			</pre>
			<h3 className="text-xl py-3 text-green-500">Mejores Prácticas</h3>
			<h4>Cuándo usar cada estrategia:</h4>
			<ul>
				<li>
					<strong>SSR:</strong> Para contenido dinámico que requiere SEO y datos
					en tiempo real
				</li>
				<li>
					<strong>SSG:</strong> Para contenido estático que no cambia
					frecuentemente
				</li>
				<li>
					<strong>ISR:</strong> Para contenido que cambia ocasionalmente pero
					necesita velocidad
				</li>
				<li>
					<strong>CSR:</strong> Para aplicaciones interactivas y datos
					personalizados
				</li>
			</ul>
			<h4>Consideraciones de Performance:</h4>
			<ul>
				<li>SSG es el más rápido para contenido estático</li>
				<li>ISR combina velocidad con frescura de datos</li>
				<li>SSR es bueno para contenido dinámico</li>
				<li>CSR puede ser lento en la carga inicial</li>
			</ul>
			<h4>Consideraciones de SEO:</h4>
			<ul>
				<li>SSR, SSG e ISR son excelentes para SEO</li>
				<li>CSR requiere técnicas adicionales para SEO</li>
				<li>Los motores de búsqueda prefieren contenido pre-renderizado</li>
			</ul>
			<h4>Flujo de Decisión:</h4>
			<div className="bg-gray-100 p-4 rounded-lg">
				<ol>
					<li>
						<strong>¿El contenido cambia frecuentemente?</strong>
						<ul>
							<li>Sí → SSR o ISR</li>
							<li>No → SSG</li>
						</ul>
					</li>
					<li>
						<strong>¿Necesitas SEO?</strong>
						<ul>
							<li>Sí → SSR, SSG o ISR</li>
							<li>No → CSR</li>
						</ul>
					</li>
					<li>
						<strong>¿Es contenido personalizado por usuario?</strong>
						<ul>
							<li>Sí → CSR</li>
							<li>No → SSR, SSG o ISR</li>
						</ul>
					</li>
					<li>
						<strong>¿Necesitas máxima velocidad?</strong>
						<ul>
							<li>Sí → SSG</li>
							<li>No → SSR o ISR</li>
						</ul>
					</li>
				</ol>
			</div>
		</main>
	);
}

export const metadata = {
	title: "Modos de Renderizado en Next.js: SSR, CSR, SSG e ISR",
	description:
		"Cuando usás Next.js 14+ con App Router, algo clave es decidir dónde llamar a los endpoints: ¿Lo hacemos en el servidor (SSR, RSC, SSG, ISR)? ¿O lo hacemos en el cliente (CSR con useEffect)? La elección impacta en el SEO, el rendimiento y hasta en la seguridad. Veamos todo con ejemplos.",
};
