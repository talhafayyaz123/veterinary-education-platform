import React, { useState } from 'react'
import styles from './FilterAccordion.module.css'

const FilterAccordion = ({ title, children, pageType, className }) => {
	const [isClose, setIsClose] = useState(false)
	return (
		<div className={`${styles.accordion_wrapper} ${pageType === 'conferences' && styles.years_wrapper} white-bg ${className}`}>
			<div className={`${styles.title_wrapper} ${pageType === 'conferences' && styles.year_title}`} onClick={() => setIsClose(!isClose)}>
				<h5>{title}</h5>
				<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke={pageType === 'conferences' ? 'var(--white)' : 'var(--secondary)'} className={`${!isClose && 'icon-rotated'} transition`}>
					<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
				</svg>
			</div>

			<div className={styles.opened_accordion} style={{ maxHeight: isClose ? '0' : '999999px' }}>
				<div className={`${styles.wrapper} active-scrollbar`}>{children}</div>
			</div>
		</div>
	)
}

export default FilterAccordion
