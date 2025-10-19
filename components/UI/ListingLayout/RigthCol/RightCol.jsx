import React from 'react'
import styles from './RightCol.module.css'

const RigthCol = ({ children, className = '' }) => {
	return <div className={`${styles.listing_wrapper} ${className}`}>{children}</div>
}

export default RigthCol
