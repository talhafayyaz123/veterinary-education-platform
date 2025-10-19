import React, { useEffect, useRef, useState } from 'react'
import styles from './NotificationIcons.module.css'
import { useRouter } from 'next/router'
import { unlockScroll } from '../../utils/scrollLock'
import { DarkLoader } from '../Loader/Loader'
import axios from 'axios'
import { vetProBaseApiUrl } from '../../utils/config'
import NotificationListing from '../NotificationListing/NotificationListing'
import Link from 'next/link'
import useSocket from '../../utils/socket'
import Cookies from 'js-cookie'

const NotificationIcons = ({ session, showNotifications, setshowNotifications, notificationData, setnotificationData }) => {
	const [notificationsLoading, setnotificationsLoading] = useState(false)
	const [notiCount, setnotiCount] = useState(0)
	const [moreDara, setmoreData] = useState()

	const router = useRouter()
	const userId = Cookies.get('vet_tech_user_id')
	const socket = useSocket(userId)
	const intervalRef = useRef(null)

	const notificationHandler = async () => {
		if (router?.asPath?.includes('/notifications')) {
			unlockScroll()
			return
		} else {
			setshowNotifications(true)
			setnotificationsLoading(true)

			const res = await axios(`${vetProBaseApiUrl}/user/vet-pro-notifications/${session?.user?.id}`)
			res?.data?.success && setnotificationData(res?.data?.data?.data)

			setmoreData(res?.data?.data?.total)

			setnotiCount(res?.data?.count)

			setTimeout(() => {
				setnotificationsLoading(false)
			}, 500)
		}
	}

	const notificationCount = async () => {
		const res = await axios.get(`${vetProBaseApiUrl}/user/notifications/count/${session?.user?.id}`)
		notiCount != res?.data?.count && setnotiCount(res?.data?.count)
	}
	useEffect(() => {
		if (session?.user?.id !== undefined && socket) {
			const handleReceiveMessage = async (data) => {
				notificationCount()
			}
			socket.on('receiveMessage', handleReceiveMessage)
			socket.on('job_notification', handleReceiveMessage)
			console.log('next time')
			notificationCount()
		}
	}, [session, socket])

	return (
		<>
			<a className={`${styles.icon_wrapper} ${styles.noti_icon} ${styles.desktop_noti_icon}`} onClick={() => !showNotifications && notificationHandler()}>
				<div>
					<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--white)'>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							d='M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5'
						/>
					</svg>

					{notiCount !== undefined && notiCount !== null && <div className={`${styles.badge} ${styles.desktop_badge} lite-dark-primary-bg white-color`}>{notiCount}</div>}
				</div>
			</a>
			{router?.asPath?.includes('notifications') ? (
				<></>
			) : (
				<div className={`white-bg shadow transition ${showNotifications ? styles.notification_menu : undefined} ${styles.notification_wrapper} ${styles.desktop_wrapper}`}>
					<h5 className={`${styles.title} ${styles.notification_container} primary-color lite-pink-bg`}>Notifications</h5>

					<div className={styles.overflow_noti}>
						{!notificationsLoading ? (
							<>
								{notificationData?.length > 0 ? (
									<>
										{notificationData?.map((data) => {
											return <NotificationListing data={data} key={data?.id} setnotificationData={setnotificationData} setshowNotifications={setshowNotifications} session={session} />
										})}
									</>
								) : (
									<div className={styles.no_result}>No notifications found!</div>
								)}
								{moreDara > 20 && notificationData?.length > 0 ? (
									<Link href={`/dashboard/notifications`}>
										<a
											onClick={() => (
												setshowNotifications(false),
												setTimeout(() => {
													setnotificationData([])
												}, 300)
											)}
											className={styles.more_results}
										>
											View All
										</a>
									</Link>
								) : (
									moreDara < 20 && <div className={styles.no_more_result}>No more notifications</div>
								)}
							</>
						) : (
							<DarkLoader className={styles.notification_loader} />
						)}
					</div>
				</div>
			)}
		</>
	)
}

export default NotificationIcons
