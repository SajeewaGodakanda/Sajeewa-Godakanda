import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Projects from "../components/sections/Projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 selection:bg-sky-500/30">
      <Hero />
      <About />
      <Projects />
      {/* We will add the Newsletter and Footer components here later */}
    </main>
  );
}

// import React from 'react'

// export const metadata = {
// 	title: 'My Portfolio',
// 	description: 'Welcome to my portfolio landing page',
// }

// export default function Home() {
// 	return (
// 		<main style={{fontFamily: 'Inter, sans-serif', padding: 40, lineHeight: 1.6}}>
// 			<header style={{maxWidth: 900, margin: '0 auto', textAlign: 'center'}}>
// 				<h1 style={{fontSize: 48, margin: '0 0 12px'}}>Hello — I&apos;m [Your Name]</h1>
// 				<p style={{fontSize: 18, color: '#444', margin: 0}}>
// 					I build modern web applications and beautiful digital experiences.
// 				</p>
// 			</header>

// 			<section style={{maxWidth: 900, margin: '40px auto 0', display: 'grid', gap: 24}}>
// 				<div>
// 					<h2 style={{margin: '0 0 8px'}}>About</h2>
// 					<p style={{margin: 0}}>
// 						I am a developer focused on frontend and full-stack projects. I enjoy
// 						working with React, TypeScript and modern tooling to create fast,
// 						accessible interfaces.
// 					</p>
// 				</div>

// 				<div>
// 					<h2 style={{margin: '0 0 8px'}}>Featured Projects</h2>
// 					<ul style={{margin: 0, paddingLeft: 20}}>
// 						<li>Project A — A web app for ...</li>
// 						<li>Project B — An e-commerce demo ...</li>
// 						<li>Project C — Open-source library ...</li>
// 					</ul>
// 				</div>

// 				<div>
// 					<h2 style={{margin: '0 0 8px'}}>Contact</h2>
// 					<p style={{margin: 0}}>Email: hello@example.com</p>
// 				</div>
// 			</section>

// 			<footer style={{maxWidth: 900, margin: '60px auto 0', textAlign: 'center', color: '#666'}}>
// 				© {new Date().getFullYear()} [Your Name]. Built with Next.js.
// 			</footer>
// 		</main>
// 	)
// }
