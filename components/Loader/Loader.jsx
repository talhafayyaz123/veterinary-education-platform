import React from 'react'
import styles from './Loader.module.css'

const LiteLoader = ({ className = '', loaderType }) => {
	return (
		<div className={`${styles.loader_wrapper} ${className}`}>
			<div className={`${styles.lite_loader} ${styles.loader} ${loaderType === 'sml' && styles.sml}`}></div>
		</div>
	)
}

const DarkLoader = ({ className = '', loaderType, alertType }) => {
	return (
		<div className={`${styles.loader_wrapper} ${alertType !== "delete"  && className}`}>
			<div className={`${styles.dark_loader} ${styles.loader} ${loaderType === 'sml' && styles.sml} ${alertType === "delete" && className}`}></div>
		</div>
	)
}

const BlackLoader = ({ className = '', loaderType }) => {
	return (
		<div className={`${styles.loader_wrapper} ${className}`}>
			<div className={`${styles.black_loader} ${styles.loader} ${loaderType === 'sml' && styles.sml}`}></div>
		</div>
	)
}

export { LiteLoader, DarkLoader, BlackLoader }
