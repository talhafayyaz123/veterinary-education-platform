import React from 'react'
import { signOut } from 'next-auth/react'
import styles from './ProfileMenu.module.css'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import Cookies from 'js-cookie'

const ProfileMenu = ({ showProfileMenu, setshowProfileMenu, setredirectedToJobProfilePages, className = '' }) => {
	const { data: session } = useSession()
	const router = useRouter()

	return (
		<div className={`${styles.profile_wrapper}  white-bg shadow transition ${showProfileMenu && styles.show_profile_menu} ${className}`}>
			<div className={styles.link_wrapper}>
				{router?.asPath !== `/dashboard` ? (
					<Link href={`/dashboard`}>
						<a className={styles.profile_link} onClick={() => setshowProfileMenu(false)}>
							Dashboard
						</a>
					</Link>
				) : (
					<a className={styles.profile_link}>Dashboard</a>
				)}
				<div
					onClick={() => {
						setshowProfileMenu(false), signOut({ redirect: false }), Cookies.remove('vet_tech_user_id'), router.pathname !== '/' && router.push('/'), setredirectedToJobProfilePages(false)
					}}
				>
					<a className={styles.profile_link}>Sign out</a>
				</div>
			</div>
		</div>
	)
}

export default ProfileMenu
