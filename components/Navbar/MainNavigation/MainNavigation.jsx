import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import Smallbar from '../Smallbar/Smallbar'
import HeaderIcons from './HeaderIcons/HeaderIcons'
import styles from './MainNavigation.module.css'
import lplogo from '../../../public/icons/lp-logo.svg'
import { useRouter } from 'next/router'
import Modal from '../../UI/Modal/Modal'
import RequestCertificate from '../RequestCertificate/RequestCertificate'

const MainNavigation = () => {
	const router = useRouter()
	const [modal, setModal] = useState(false)
	return (
		<header className={`${styles.header_container} lp-gradient`}>
			{/* <header className={`${styles.header_container} ${router?.pathname === '/vt-availability' || router?.pathname === '/vt-preferences' || router?.pathname === '/vt-experience' || router?.pathname === '/vt-qualifications' || router?.pathname === '/vt-about' ? 'purple-gradient' : 'lp-gradient'}`}> */}
			<div className={`${styles.header_wrapper} sec-container`} style={{ justifyContent: router.pathname == '/email-verified' ? 'center' : undefined }}>
				{/* logo */}

				<Link href='/'>
					<a className={styles.logo}>
						<Image src={lplogo} alt='VetandTech' />
					</a>
				</Link>

				{router.pathname !== '/email-verified' && (
					<div className={styles.navigation_wrapper}>
						<Smallbar setModal={setModal} />

						<HeaderIcons setModal={setModal} />
					</div>
				)}
				<Modal modal={modal} setModal={setModal}>
					{modal && <RequestCertificate modal={modal} setModal={setModal} />}
				</Modal>
			</div>
		</header>
	)
}

export default MainNavigation
