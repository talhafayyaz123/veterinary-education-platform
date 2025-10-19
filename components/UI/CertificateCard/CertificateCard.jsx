import React from 'react'
import styles from './CertificateCard.module.css'
import Link from 'next/link'

const CertificateCard = ({ data }) => {
	const { name, slug, certificate } = data
	return (
		<div className={`${styles.card} white-bg radius gray-border`}>
			<div className={styles.name}>{name}</div>
			<div className={styles.btns_wrapper}>
				<a href={certificate} target='__black' rel='noreferrer' download className={styles.download}>
					<button className={`sml-btn gradient-btn`}>
						Download{' '}
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor'>
							<path strokeLinecap='round' strokeLinejoin='round' d='M9 8.25H7.5a2.25 2.25 0 00-2.25 2.25v9a2.25 2.25 0 002.25 2.25h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25H15M9 12l3 3m0 0l3-3m-3 3V2.25' />
						</svg>
					</button>
				</a>
				<Link href={`/webinars/${slug}/video`}>
					<a>
						<button className={`sml-btn primary-btn white-color`}>
							Watch Webinar
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='currentColor'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75' />
							</svg>
						</button>
					</a>
				</Link>
			</div>
		</div>
	)
}

export default CertificateCard
