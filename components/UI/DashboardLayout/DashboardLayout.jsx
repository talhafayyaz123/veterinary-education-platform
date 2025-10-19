import React, { useEffect, useRef, useState } from 'react'
import DashboardLinks from '../DashboardLinks/DashboardLinks'
import LeftCol from '../ListingLayout/LeftCol/LeftCol'
import RightCol from '../ListingLayout/RigthCol/RightCol'
import ListingLayout from '../ListingLayout/ListingLayout'
import styles from './DashboardLayout.module.css'
import { useSession } from 'next-auth/react'
import NotAuthorized from '../NotAuthorized/NotAuthorized'
import { useRouter } from 'next/router'
import { DarkLoader } from '../../Loader/Loader'
import Cookies from 'js-cookie'

const DashboardLayout = ({ pageType, children }) => {
	const { data: session, status } = useSession()
	const router = useRouter()
	const [loading, setloading] = useState(true)
	const userId = Cookies.get('vet_tech_user_id')

	const dashboardPagesContent = useRef(null)

	// const [show, setshow] = useState(true)

	// useEffect(() => {
	// 	if (router?.isReady && session !== undefined && Number(router?.query?.userid) !== session?.user?.id && router?.asPath !== '/dashboard/faq') {
	// 		const newRoute = router.asPath.replace(router?.query?.userid, session?.user?.id)
	// 		router.push(newRoute)
	// 	} else {
	// 		setTimeout(() => {
	// 			setloading(false)
	// 		}, 1000)
	// 	}
	// }, [router.asPath, session])

	useEffect(() => {
		// console.log('session?.user?.user_type', session?.user?.user_type, router?.asPath)

		// if (session?.user?.user_type !== undefined && session?.user?.user_type !== 'applicant') {
		// 	setshow(() => (!router?.asPath?.includes('/messages') && !router?.asPath?.includes('/interviews') && !router?.asPath?.includes('/wishlist') ? true : false))
		// }

		if (router?.isReady && session !== undefined && Number(userId) !== session?.user?.id && router?.asPath !== '/dashboard/faq') {
			const newRoute = router.asPath.replace(userId, session?.user?.id)
			router.push(newRoute)
		} else {
			setTimeout(
				() => {
					setloading(false)
				},
				// session?.user?.id !== undefined && session?.user?.user_type !== undefined ? 0 : 2000
				session?.user?.id !== undefined ? 0 : 1000
			)
		}
	}, [router.isReady, session?.user?.id, router?.asPath])

	// }, [router.isReady, session?.user?.id, session?.user?.user_type, router?.asPath, show])

	return session?.user?.id !== undefined ? (
		<div className={styles.container}>
			<ListingLayout className={`${styles.wrapper} ${loading ? styles.loading : undefined}`}>
				<LeftCol className={`${styles.left_col} white-bg`}>
					<DashboardLinks pageType={pageType} dashboardPagesContent={dashboardPagesContent} />
				</LeftCol>
				<RightCol className={`${styles.right_col} white-bg radius`}>
					<div ref={dashboardPagesContent} className={styles.page_content_wrapper}>
						{/* {loading || status === 'loading' ? <DarkLoader className={styles.loader} /> : show ? children : status !== 'loading' && !loading && session?.user?.user_type !== undefined && <NotAuthorized className={styles.not_show} heading={`Only users with applicant role can access this page.`} />} */}
						{loading || status === 'loading' ? <DarkLoader className={styles.loader} /> : children}
					</div>
				</RightCol>
			</ListingLayout>
		</div>
	) : (
		status !== 'loading' && !loading && <NotAuthorized className={`${styles.no_access}`} heading='Login is required to access this page.' />
	)
}

export default DashboardLayout
