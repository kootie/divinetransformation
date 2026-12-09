import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const pages = import.meta.glob('../*.html', { eager: true, query: '?raw', import: 'default' });
const services = [
	['business', 'Business Transformation', 'business-transformation1.jpg'],
	['training', 'Entrepreneurial Empowerment', 'q1.jpg'],
	['leadership', 'Leadership Development', 'q2.jpg'],
	['capacity', 'Capacity Building', 'capcity-building.jpg'],
	['camp', 'Camping Getaways', 'camping-getaways.jpg'],
	['agriculture', 'Climate Smart Agriculture', 'farming1.jpg'],
	['water', 'White Water Sports', 'whitewater.jpg'],
	['real-estate', 'Real Estate', 'realestate.jpg'],
];
const nav = [['home', 'Home'], ['our-story', 'Our Story'], ['testimonials', 'Testimonials'], ['gallery', 'Gallery'], ['news', 'News']];
const pageNames = Object.fromEntries([...services.map(([slug, name]) => [slug, name]), ...nav, ['contactus', 'Contact Us']]);

function currentPage() {
	return window.location.hash.slice(2).split('?')[0] || 'home';
}

function Header({ page }) {
	const [menuOpen, setMenuOpen] = useState(false);
	const [servicesOpen, setServicesOpen] = useState(false);
	useEffect(() => { setMenuOpen(false); setServicesOpen(false); }, [page]);
	return <>
		<div className="top-strip"><div className="site-container top-strip-inner"><span><i className="bi bi-geo-alt" /> Sagana, Kirinyaga County, Kenya</span><div><a href="mailto:info@divinetransformation.co.ke"><i className="bi bi-envelope" /> info@divinetransformation.co.ke</a><a href="tel:+254752719572"><i className="bi bi-telephone" /> +254 752 719 572</a></div></div></div>
		<header className="site-header"><div className="site-container header-inner">
			<a className="brand" href="#/home" aria-label="Divine Transformation Centre home"><img src="assets/img/sagana.png" alt="" /><span>DIVINE<br /><b>TRANSFORMATION</b><small>CENTRE</small></span></a>
			<button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`} /></button>
			<nav className={`navigation ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
				{nav.slice(0, 2).map(([slug, name]) => <a className={page === slug ? 'active' : ''} href={`#/${slug}`} key={slug}>{name}</a>)}
				<div className="service-menu"><button className={services.some(([slug]) => slug === page) ? 'active' : ''} aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>Our Services <i className="bi bi-chevron-down" /></button><div className={`service-dropdown ${servicesOpen ? 'is-open' : ''}`}>{services.map(([slug, name]) => <a href={`#/${slug}`} key={slug}>{name}</a>)}</div></div>
				{nav.slice(2).map(([slug, name]) => <a className={page === slug ? 'active' : ''} href={`#/${slug}`} key={slug}>{name}</a>)}
				<a className="nav-contact" href="#/contactus">Contact Us <i className="bi bi-arrow-up-right" /></a>
			</nav>
		</div></header>
	</>;
}

function Home() {
	return <main>
		<section className="hero"><div className="hero-shade" /><div className="site-container hero-content"><div className="eyebrow light"><span /> WELCOME TO DIVINE TRANSFORMATION CENTRE</div><h1>The path to prosperity starts with <em>your own potential.</em></h1><p>We believe the power to create the future lies within you. Let us help you unlock your potential and transform your vision into reality.</p><div className="hero-actions"><a className="button button-gold" href="#/our-story">Discover our story <i className="bi bi-arrow-up-right" /></a><a className="hero-link" href="#/contactus">Get in touch <i className="bi bi-arrow-right" /></a></div></div><div className="hero-bottom site-container"><span>INSPIRE <b>/</b> EMPOWER <b>/</b> TRANSFORM</span><span>SCROLL TO EXPLORE <i className="bi bi-arrow-down" /></span></div></section>
		<section className="intro section-pad"><div className="site-container intro-grid"><div><div className="eyebrow"><span /> A PLACE FOR POSSIBILITY</div><h2>Transformation begins <em>within.</em></h2></div><div className="intro-copy"><p>At <strong>Acres Of Fortune Limited</strong>, we believe the power to create the future lies within you. Our mission is to equip you with the mindset and skills to unlock your potential and transform your vision into reality.</p><a className="text-link" href="#/our-story">Get to know us <i className="bi bi-arrow-right" /></a></div></div></section>
		<section className="offerings section-pad"><div className="site-container"><div className="section-heading"><div><div className="eyebrow"><span /> WHAT WE DO</div><h2>Grow with <em>purpose.</em></h2></div><p>Inspiring people and organizations to achieve excellence, in business and beyond.</p></div><div className="service-grid">{services.map(([slug, name, image], index) => <a className="service-card" href={`#/${slug}`} key={slug}><div className="service-image"><img src={`assets/img/${image}`} alt="" /><span className="card-arrow"><i className="bi bi-arrow-up-right" /></span></div><div className="service-card-title"><span>{String(index + 1).padStart(2, '0')}</span><h3>{name}</h3></div></a>)}</div></div></section>
		<section className="vision"><div className="vision-image" role="img" aria-label="Divine Transformation Centre" /><div className="vision-content"><div className="eyebrow light"><span /> OUR VISION</div><h2>Potential is just the <em>beginning.</em></h2><p>To transform lives and organizations by unlocking potential, fostering innovation, and driving excellence.</p><div className="eyebrow light mission-label"><span /> OUR MISSION</div><p>To inspire and empower people and organizations with the mindset, knowledge, and skills needed for self-mastery, problem-solving, and purpose-driven leadership.</p><a className="button button-outline" href="#/contactus">Start a conversation <i className="bi bi-arrow-up-right" /></a></div></section>
		<section className="quote-section"><div className="site-container"><span className="quote-mark">“</span><blockquote>The future depends on what we do in the present.</blockquote><p>MAHATMA GANDHI</p><p className="second-quote">“Do what you can, with what you have, where you are.” <br />THEODORE ROOSEVELT</p></div></section>
	</main>;
}

function ContentPage({ page }) {
	const source = pages[`../${page}.html`];
	if (!source) return <main className="not-found site-container"><h1>Page not found</h1><a href="#/home">Return home</a></main>;
	const document = new DOMParser().parseFromString(source, 'text/html');
	const main = document.querySelector('main');
	main?.querySelectorAll('script, style, link[rel="stylesheet"]').forEach(element => element.remove());
	main?.querySelectorAll('[data-aos]').forEach(element => element.removeAttribute('data-aos'));
	main?.querySelectorAll('a[href$=".html"]').forEach(link => { link.setAttribute('href', `#/${link.getAttribute('href').replace('.html', '')}`); });
	main?.querySelectorAll('[style*="white-space: nowrap"]').forEach(element => { element.style.whiteSpace = 'normal'; });
	main?.querySelectorAll('.testimonial-slider, .swiper-wrapper, .swiper-slide').forEach(element => { element.classList.remove('swiper', 'swiper-wrapper', 'swiper-slide'); });
	main?.querySelectorAll('.swiper-pagination, .swiper-button-prev, .swiper-button-next').forEach(element => element.remove());
	main?.querySelectorAll('.glightbox').forEach(link => { const image = link.querySelector('img'); if (image) link.setAttribute('href', image.getAttribute('src')); });
	const verification = main?.querySelector('#verify_contact');
	if (verification) verification.setAttribute('name', 'verify_contact');
	return <main><div className="page-banner"><div className="site-container"><div className="eyebrow light"><span /> DIVINE TRANSFORMATION CENTRE</div><h1>{pageNames[page] || 'Explore'}</h1><p><a href="#/home">Home</a> <i className="bi bi-chevron-right" /> {pageNames[page] || 'Explore'}</p></div></div><div className="legacy-content" dangerouslySetInnerHTML={{ __html: main?.innerHTML || '' }} /></main>;
}

function Footer() {
	return <footer className="site-footer"><div className="site-container"><div className="footer-main"><div className="footer-brand"><div className="eyebrow light"><span /> LET'S GROW TOGETHER</div><h2>Your potential.<br /><em>Our purpose.</em></h2><a className="footer-contact" href="#/contactus">Let's talk <i className="bi bi-arrow-up-right" /></a></div><div className="footer-column"><h3>EXPLORE</h3><a href="#/our-story">Our Story</a><a href="#/gallery">Gallery</a><a href="#/testimonials">Testimonials</a><a href="#/news">News</a></div><div className="footer-column"><h3>GET IN TOUCH</h3><a href="mailto:info@divinetransformation.co.ke">info@divinetransformation.co.ke</a><a href="tel:+254752719572">+254 752 719 572</a><span>Sagana, Kirinyaga County, Kenya</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Divine Transformation Centre. All rights reserved.</span><span>ACRES OF FORTUNE LIMITED</span></div></div></footer>;
}

function App() {
	const [page, setPage] = useState(currentPage);
	useEffect(() => { const onHashChange = () => { setPage(currentPage()); window.scrollTo(0, 0); }; window.addEventListener('hashchange', onHashChange); return () => window.removeEventListener('hashchange', onHashChange); }, []);
	return <><Header page={page} />{page === 'home' || page === 'index' ? <Home /> : <ContentPage page={page} />}<Footer /></>;
}

createRoot(document.getElementById('root')).render(<App />);