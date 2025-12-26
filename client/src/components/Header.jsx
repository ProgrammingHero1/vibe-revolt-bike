import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import searchIcon from '../assets/icons/search.svg'
import userIcon from '../assets/icons/user.svg'
import cartIcon from '../assets/icons/cart.svg'

export default function Header() {
	const [cartCount, setCartCount] = useState(0)

	const updateCartCount = () => {
		const cart = JSON.parse(localStorage.getItem('cart') || '[]')
		const count = cart.reduce((sum, item) => sum + item.quantity, 0)
		setCartCount(count)
	}

	useEffect(() => {
		updateCartCount()
		window.addEventListener('cartUpdated', updateCartCount)
		return () => window.removeEventListener('cartUpdated', updateCartCount)
	}, [])

	return (
		<header className="site-header">
			<div className="container header-inner">
				<Link to="/" className="brand">
					<img src="/logo.png" alt="Revolt Bikes" className="brand-logo-full" />
				</Link>

				<nav className="nav">
					<Link to="/bikes" className="active">Bikes</Link>
					<a href="#">Accessories</a>
					<a href="#">Gear</a>
					<a href="#">About</a>
					<a href="#">Contact</a>
				</nav>

				<div className="header-utils">
					<button className="icon-btn" aria-label="search">
						<img src={searchIcon} className="icon-img" alt="search"/>
					</button>

					<button className="icon-btn" aria-label="account">
						<img src={userIcon} className="icon-img" alt="account"/>
					</button>

					<Link to="/cart" className="icon-btn cart" aria-label="cart">
						<img src={cartIcon} className="icon-img" alt="cart"/>
						{cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
					</Link>
				</div>
			</div>
		</header>
	)
}
