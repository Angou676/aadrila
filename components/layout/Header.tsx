'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { toggleMobileMenu, closeMobileMenu } from '@/lib/redux/slices/uiSlice';
import logoImg from '@/assets/images/logoImg.svg';
import Image from 'next/image';

const navigation = [
	{ name: 'Home', href: '/' },
	{ name: 'Industries', href: '/industries' },
	{ name: 'Products', href: '/products' },
	{ name: 'Blog', href: '/blog' },
	{ name: 'Contact Us', href: '/contactUs' },
	{ name: 'About Us', href: '/about' },
];

export default function Header() {
	const pathname = usePathname();
	const dispatch = useAppDispatch();
	const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);

	const handleLinkClick = () => dispatch(closeMobileMenu());

	return (
		<header className="fixed top-0 z-50 w-full border-b border-border/20 bg-gradient-to-r from-white/90 via-sky-50/60 to-white/90 ">
			<nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
				{/* Left: logo */}
				<div className="flex lg:flex-1">
					<Link
						href="/"
						className="flex items-center"
						onClick={handleLinkClick}
					>
						<Image
							src={logoImg as unknown as string}
							alt="Aadrila logo"
							className="h-12 w-auto"
						/>
					</Link>
				</div>

				{/* Center: navigation (centered on lg+) */}
				<div className="hidden lg:flex lg:flex-1 lg:justify-center lg:gap-x-8 ">
					{navigation.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							onClick={handleLinkClick}
							className={`text-sm font-medium transition-colors w-max ${
								pathname === item.href ? 'text-primary' : 'text-gray-700'
							} hover:text-primary`}
						>
							{item.name}
						</Link>
					))}
				</div>

				{/* Right: CTA */}
				<div className="hidden lg:flex lg:flex-1 lg:justify-end">
					<Link
						href="/demo"
						onClick={handleLinkClick}
						className="inline-flex items-center rounded-full bg-[#3478D6] px-6 py-2 text-sm font-semibold text-white shadow-md hover:opacity-95"
						aria-label="Get a Demo"
					>
						Get a Demo
					</Link>
				</div>

				{/* Mobile: hamburger */}
				<div className="flex lg:hidden">
					<button
						type="button"
						className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
						onClick={() => dispatch(toggleMobileMenu())}
						aria-label="Toggle menu"
					>
						<span className="sr-only">Toggle menu</span>
						{mobileMenuOpen ? (
							<X className="h-6 w-6" />
						) : (
							<Menu className="h-6 w-6" />
						)}
					</button>
				</div>
			</nav>

			{/* Mobile menu panel */}
			{mobileMenuOpen && (
				<div className="lg:hidden">
					<div className="space-y-1 px-4 pb-4 pt-2">
						{navigation.map((item) => (
							<Link
								key={item.name}
								href={item.href}
								onClick={handleLinkClick}
								className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
									pathname === item.href
										? 'bg-primary text-primary-foreground'
										: 'text-foreground hover:bg-accent'
								}`}
							>
								{item.name}
							</Link>
						))}

						<div className="pt-2">
							<Link
								href="/demo"
								onClick={handleLinkClick}
								className="block w-full rounded-full bg-primary px-4 py-2 text-center text-sm font-semibold text-white hover:opacity-95"
							>
								Get a Demo
							</Link>
						</div>
					</div>
				</div>
			)}
		</header>
	);
}
