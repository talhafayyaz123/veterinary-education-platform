import React, { useContext, useState } from 'react'
import styles from './HeaderIcons.module.css'
import { useSession } from 'next-auth/react'
import MobileNavbar from '../../MobileNavbar/MobileNavbar'
import ProfileMenu from '../../../UI/ProfileMenu/ProfileMenu'
import { GlobalProvider } from '../../../../context/AppProvider'
import Link from 'next/link'

const HeaderIcons = ({ setModal }) => {
	const { data: session, status } = useSession()
	const { userData, setredirectedToJobProfilePages } = useContext(GlobalProvider)
	const [showProfileMenu, setshowProfileMenu] = useState(false)

	const profileMenuHandler = () => {
		setshowProfileMenu(!showProfileMenu)
	}

	// close dropdown if clicked elsewhere
	if (typeof window !== 'undefined') {
		let profileMenuWrapper = document.querySelector('.profile-menu-wrapper')
		document.body.addEventListener('mousedown', (e) => {
			e.stopPropagation()
			if (showProfileMenu === true) {
				if (!profileMenuWrapper.contains(e.target)) {
					setshowProfileMenu(false)
				}
			} else {
				return
			}
		})
	}

	return (
		<div className='header_icons_container'>
			<div className={styles.header_icons_wrapper}>
				{/* contact-icon */}
				{/* <Link href='/contact'>
					<a className={`contact_icon_wrapper ${styles.icon_wrapper} white-color  ${styles.contact_btn}`}>Contact</a>
				</Link> */}

				{/* {session && status !== 'loading' && (
					<Link href='/cart'>
						<a className={`${styles.cart_icon_wrapper} ${styles.icon_wrapper} transition`}>
							<svg id='Icon' xmlns='http://www.w3.org/2000/svg' width={24} height={24} viewBox='0 0 24 24'>
								<g id='Icon-2' data-name='Icon'>
									<g id='Icon_Glyph_25_Shipping' data-name='Icon/Glyph/25/Shipping'>
										<g id='iconspace_Stroller_25px'>
											<path id='path' d='M0,0H24V24H0Z' fill='none' />
											<path
												id='path-2'
												data-name='path'
												d='M16.079,20.16a2.255,2.255,0,0,1-2.266-2.239,2.218,2.218,0,0,1,.129-.746H11.166a2.2,2.2,0,0,1,.13.746,2.266,2.266,0,0,1-4.532,0,2.22,2.22,0,0,1,.547-1.459,3.727,3.727,0,0,1-1.535-2.635l-.012-.113a3.509,3.509,0,0,1-2.258-2.952L3.2,7.323c0-.022-.008-.043-.011-.066L2.865,4.107l-.183-1.5A1.25,1.25,0,0,0,1.43,1.493H.755A.752.752,0,0,1,0,.746.751.751,0,0,1,.755,0H1.43A2.749,2.749,0,0,1,4.185,2.458l.138,1.329H19.656a.5.5,0,0,1,.391.184.492.492,0,0,1,.1.409l-1.339,6.749a3.52,3.52,0,0,1-3.459,2.812H7.323a2.275,2.275,0,0,0,2.21,1.741h6.323a.268.268,0,0,1,.061,0h.007c.046,0,.1,0,.156,0a2.239,2.239,0,1,1,0,4.477Zm0-3.234a1,1,0,1,0,1.007.994A1,1,0,0,0,16.079,16.926Zm-7.05,0a1,1,0,1,0,1.007.994A1,1,0,0,0,9.03,16.926Z'
												transform='translate(0.96 1.92)'
												fill='#fff'
											/>
										</g>
									</g>
								</g>
								<g id='Shape' transform='translate(17 3)'>
									<rect id='Shadow' width={6} height={6} rx={3} fill='rgba(0,0,0,0)' stroke='var(--primary)' strokeMiterlimit={10} strokeWidth={1} style={{ mixBlendMode: 'screen', isolation: 'isolate' }} />
									<rect id='Fill' width={6} height={6} rx={3} fill='var(--white)' stroke='var(--primary)' strokeWidth={1} />
								</g>
							</svg>
							<div className={`${styles.badge} primary-bg white-color`}>{cartitemsLength}</div>
						</a>
					</Link>
				)} */}

				{/* login-icon */}
				{status === 'loading' ? (
					<button className='sml-btn black-color'>Authenticating</button>
				) : session && status !== 'loading' ? (
					<div className={`${styles.profile_container} profile-menu-wrapper`}>
						<a className={`${styles.login_icon_wrapper} ${styles.desktop_user_btn} profile_open_btn black-color`} onClick={() => profileMenuHandler()}>
							<button className='sml-btn black-color'>
								{userData?.first_name}
								<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='w-6 h-6'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
								</svg>
							</button>
						</a>

						<a className={`${styles.login_icon_wrapper} ${styles.mob_user_btn} profile_open_btn black-color`} onClick={() => profileMenuHandler()}>
							<button className='sml-btn black-color'>{userData?.first_name?.slice(0, 1)}</button>
						</a>

						<ProfileMenu className={`${styles.profile_menu}`} setshowProfileMenu={setshowProfileMenu} showProfileMenu={showProfileMenu} setredirectedToJobProfilePages={setredirectedToJobProfilePages} />
					</div>
				) : (
					<Link href='/auth/signin'>
						<a className={`${styles.login_icon_wrapper} ${styles.icon_wrapper} black-color`}>
							<button className='sml-btn black-color'>Sign in</button>
						</a>
					</Link>
				)}

				<MobileNavbar setModal={setModal} />
			</div>
		</div>
	)
}

export default HeaderIcons
