import React, { useContext, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import { useRouter } from 'next/router'
import BackToTop from '../PageComponents/BackToTop/BackToTop'
import LandingPageNavbar from '../../components/PageComponents/LandingPage/LandingPageNavbar/LandingPageNavbar'
import Cookie from '../UI/Cookie/Cookie'
import LandingPageFooter from '../../components/PageComponents/LandingPage/LandingPageFooter/LandingPageFooter'
 import Modal from '../UI/Modal/Modal'
import { GlobalProvider } from '../../context/AppProvider'
// import ImgWithLoader from '../UI/ImgWithLoader/ImgWithLoader'
// import modalBanner from '/public/modal-banner.jpg'
// import Link from 'next/link'
 import styles from './Layout.module.css'

const Layout = ({ children, network }) => {
	const router = useRouter()
	const { modal, setModal } = useContext(GlobalProvider)

	// const [modal, setModal] = useState(false)
	// useEffect(() => {
	// 	if (router?.asPath === '/') {
	// 		setTimeout(() => {
	// 			setModal(true)
	// 		}, 5000)
	// 	}
	// }, [])

	return (
		<>
			{router.pathname !== '/mobile' && <Cookie />}
			{/* {network && router?.pathname !== '/auth/signin' && !router?.asPath?.includes('/video-meeting') && <>{router.pathname === '/' || router.pathname === '/mobile' ? <LandingPageNavbar /> : <Navbar />}</>} */}
			{network && router?.pathname !== '/auth/signin' && !router?.asPath?.includes('/video-meeting') && (router.pathname === '/mobile' ? <LandingPageNavbar /> : <Navbar />)}

			<main>
				{/* <Modal modal={modal} setModal={setModal} modalType='video'>
					<Link href='/webinars/summer-expo-at-dvm-central'>
						<a className={`${styles.webinar_modal_wrapper} radius`} onClick={() => setModal(false)}>
							<ImgWithLoader className={styles.modal_img} width={900} height={506} src={modalBanner} alt='Summer Expo at DVM Central' />
						</a>
					</Link>
				</Modal> */}
				{modal &&
				  <Modal className={styles.modal_wrapper} modal={modal} setModal={setModal}>
				
					<div className={styles.msg_wrapper} >
						<p  className={`${styles.modal_session_wrapper} primary-color`}>Session Expired</p><br></br>
						<p>Your session has expired. Please log in again.</p>
					</div>
				
			  </Modal>}

				{children}
				<BackToTop />
			</main>
			{network && !router?.asPath?.includes('/video-meeting') && <>{router.pathname !== '/mobile' && router.pathname !== '/email-verified' && router.pathname !== '/auth/signin' && <LandingPageFooter />}</>}
		</>
	)
}

export default Layout
