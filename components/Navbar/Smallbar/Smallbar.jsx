import React from 'react'
import styles from './Smallbar.module.css'
import SmallbarNavigation from './SmallbarNavigation/SmallbarNavigation'

const Smallbar = ({ setModal }) => {
	return (
		<nav aria-label='small navbar below main navigation' className={`${styles.small_header_container}`}>
			<div className={`${styles.small_header_wrapper}`}>
				<SmallbarNavigation setModal={setModal} />
			</div>
		</nav>
	)
}

export default Smallbar
