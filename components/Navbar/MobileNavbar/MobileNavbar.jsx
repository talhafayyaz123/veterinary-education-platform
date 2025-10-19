import React, { useState } from 'react'
import styles from './MobileNavbar.module.css'
import PageNavigation from './PageNavigation/PageNavigation'
import { lockScroll } from '../../../utils/scrollLock'

const MobileNavbar = ({ setModal }) => {
	const [showMobPagesNav, setShowMobPagesNav] = useState(false)

	return (
		<>
			<header aria-label='mobile navigation' className={`${styles.nav_bottom_bar_container}`}>
				<div className={`${styles.icon_wrapper} page-navigation-icon-wrapper`} onClick={() => (setShowMobPagesNav(true), lockScroll())}>
					<svg xmlns='http://www.w3.org/2000/svg' className='page-navigation-icon cursor-pointer' fill='none' viewBox='0 0 24 24' stroke='var(--white)'>
						<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h16' />
					</svg>
					{/* <span>Menu</span> */}
				</div>
			</header>
			<PageNavigation showMobPagesNav={showMobPagesNav} setShowMobPagesNav={setShowMobPagesNav} setModal={setModal} />
		</>
	)
}

export default MobileNavbar
