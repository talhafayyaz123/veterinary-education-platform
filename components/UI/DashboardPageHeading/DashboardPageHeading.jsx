import React from 'react'
import styles from './DashboardPageHeading.module.css'

const DashboardPageHeading = ({ heading }) => {
	return (
		<div className={`${styles.info_heading} radius`}>
			<h3>{heading}</h3>
		</div>
	)
}

export default DashboardPageHeading
