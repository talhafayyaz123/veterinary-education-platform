import React from 'react'
import styles from './VetRefs_Tabs.module.css'
import Link from 'next/link'

const VetRefs_Tabs = ({ pageType, className }) => {
	return (
		<div className={`${styles.tab_wrapper} ${className}`}>
			<Link href='/vet-refs/canis'>
				<a>
					<button className={`${styles.tab} black-color ${pageType == 'article' ? styles.no_border : undefined} ${styles.active}`}>Canis</button>
				</a>
			</Link>

			<Link href='/vet-refs/canis'>
				<a>
					<button className={`${styles.tab} black-color ${pageType == 'article' ? styles.no_border : undefined} ${styles.felis}`}>Felis</button>
				</a>
			</Link>

			<Link href='/vet-refs/canis'>
				<a>
					<button className={`${styles.tab} black-color ${pageType == 'article' ? styles.no_border : undefined} ${styles.lapis}`}>Lapis</button>
				</a>
			</Link>

			<Link href='/vet-refs/canis'>
				<a>
					<button className={`${styles.tab} black-color ${pageType == 'article' ? styles.no_border : undefined} ${styles.exotis}`}>Exotis</button>
				</a>
			</Link>

			<Link href='/vet-refs/canis'>
				<a>
					<button className={`${styles.tab} black-color ${pageType == 'article' ? styles.no_border : undefined} ${styles.equis}`}>Equis</button>
				</a>
			</Link>

			<Link href='/vet-refs/canis'>
				<a>
					<button className={`${styles.tab} black-color ${pageType == 'article' ? styles.no_border : undefined} ${styles.bovis}`}>Bovis</button>
				</a>
			</Link>
		</div>
	)
}

export default VetRefs_Tabs
