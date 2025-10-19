import React from 'react'
import styles from './DownloadApp.module.css'
import Image from 'next/image'
import playstoreIcon from '/public/icons/play-store-icon.svg'
import applestoreIcon from '/public/icons/apple-store-icon.svg'

const DownloadApp = ({ router }) => {
	return (
		<div className={styles.downlaod_app_container}>
			<div className={`${router?.pathname === '/' || router?.pathname === '/become-speaker' ? 'black-color' : 'white-color'} ${styles.downlaod}`}>Download App</div>
			<div className={styles.app_btn_wrapper}>
				<a className={styles.icon_wrapper} href='https://play.google.com/store/apps/details?id=com.gtechsources.vetresources.app' target='_blank' rel='noreferrer'>
					<Image layout='fill' src={playstoreIcon} alt='Play Store' />
				</a>

				<a className={styles.icon_wrapper} href='https://apps.apple.com/pk/app/vet-and-tech/id6444670528' target='_blank' rel='noreferrer'>
					<Image layout='fill' src={applestoreIcon} alt='Apple Store' />
				</a>
			</div>
		</div>
	)
}

export default DownloadApp
