import React from 'react'
import styles from './NotificationListing.module.css'
import Link from 'next/link'
import { vetProBaseApiUrl } from '../../utils/config'

const NotificationListing = ({ data, setshowNotifications, setnotificationData, Listingtype }) => {
	const { notification_type, clinic_slug, message, created_time, job_slug, is_read, id } = data

	const getStatus = async (id) => {
		const res = await fetch(`${vetProBaseApiUrl}/user/vet-pro-notification-read/${id}`, {
			headers: {
				'Content-Type': 'application/json'
			}
		})
	}

	return (
		<>
			{notification_type === 'job_deadline_extend' || notification_type === 'featured_job_deadline_extend' ? (
				<div style={{ marginBottom: '.5rem', width: '100%' }} className={`${styles.main_content} ${Listingtype === 'dashboard' ? styles.border : undefined}   white-bg ${styles.notification} ${styles.header_padding} `}>
					<div className={styles.round_wrapper}>
						<div className={`radius ${is_read === 0 ? styles.round : styles.unread}`} />
					</div>
					<div className={styles.width}>
						<Link href={`/clinics/${clinic_slug}?name=${job_slug}`}>
							<a
								onClick={() => {
									getStatus(id)

									if (Listingtype !== 'dashboard') {
										setshowNotifications(false)
										setTimeout(() => {
											setnotificationData([])
										}, 300)
									}
								}}
							>
								<div>
									{message.substring(0, message.indexOf('job') + 4)}
									<span className='primary-color'>{message.substring(message.indexOf('job') + 4, message.indexOf('has'))}</span>
									{message.substring(message.indexOf('has'))}
									<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
								</div>
							</a>
						</Link>
					</div>
				</div>
			) : notification_type === 'new_job' ? (
				<Link href={`/clinics/${clinic_slug}?name=${job_slug}`}>
					<a
						style={{ marginBottom: '.5rem', width: '100%' }}
						onClick={() => {
							getStatus(id)

							if (Listingtype !== 'dashboard') {
								setshowNotifications(false)
								setTimeout(() => {
									setnotificationData([])
								}, 300)
							}
						}}
					>
						<div className={`white-bg ${Listingtype === 'dashboard' ? styles.border : undefined} ${styles.notification} ${styles.header_padding} `}>
							<div className={`${styles.main_content} `}>
								<div className={styles.round_wrapper}>
									<div className={`radius ${is_read === 0 ? styles.round : styles.unread}`} />
								</div>
								<div>
									<span className='primary-color'>{message.substring(0, message.indexOf('has'))}</span>
									{message.substring(message.indexOf('has'), message.indexOf('of') + 3)}
									<span className='primary-color'>{message.substring(message.indexOf('of') + 3).trim()}</span>

									<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
								</div>
							</div>
						</div>
					</a>
				</Link>
			) : notification_type === 'new_featured_job' ? (
				<Link href={`/clinics/${clinic_slug}?name=${job_slug}`}>
					<a
						style={{ marginBottom: '.5rem', width: '100%' }}
						onClick={() => {
							getStatus(id)

							if (Listingtype !== 'dashboard') {
								setshowNotifications(false)
								setTimeout(() => {
									setnotificationData([])
								}, 300)
							}
						}}
					>
						<div className={`white-bg ${Listingtype === 'dashboard' ? styles.border : undefined} ${styles.notification} ${styles.header_padding} `}>
							<div className={`${styles.main_content} `}>
								<div className={styles.round_wrapper}>
									<div className={`radius ${is_read === 0 ? styles.round : styles.unread}`} />
								</div>
								<div>
									{message.substring(0, message.indexOf('“'))}
									<span className='primary-color'>{message.substring(message.indexOf('“'), message.indexOf('”') + 1)}</span>
									{message.substring(message.indexOf('”') + 1)}

									<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
								</div>
							</div>
						</div>
					</a>
				</Link>
			) : notification_type === 'job_application_response' ? (
				<Link href={`/dashboard/jobs-applied?name=${job_slug}`}>
					<a
						onClick={() => {
							getStatus(id)

							if (Listingtype !== 'dashboard') {
								setshowNotifications(false)
								setTimeout(() => {
									setnotificationData([])
								}, 300)
							}
						}}
					>
						<div className={`white-bg ${Listingtype === 'dashboard' ? styles.border : undefined} ${styles.header_padding} ${styles.notification} `}>
							<div className={styles.main_content}>
								<div className={styles.round_wrapper}>
									<div className={`radius ${is_read === 0 ? styles.round : styles.unread}`} />
								</div>
								<div>
									{message.substring(0, message.indexOf('“'))}
									<span className='primary-color'>{message.substring(message.indexOf('“'), message.indexOf('”') + 1)}</span>
									{message.substring(message.indexOf('”') + 1)}
									<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
								</div>
							</div>
						</div>
					</a>
				</Link>
			) : notification_type === 'interview_schedule' ? (
				<Link href={`/dashboard/interviews`}>
					<a
						style={{ marginBottom: '.5rem', width: '100%' }}
						onClick={() => {
							getStatus(id)

							if (Listingtype !== 'dashboard') {
								setshowNotifications(false)
								setTimeout(() => {
									setnotificationData([])
								}, 300)
							}
						}}
					>
						<div className={`white-bg ${Listingtype === 'dashboard' ? styles.border : undefined} ${styles.header_padding} ${styles.notification}`}>
							<div className={styles.main_content}>
								<div className={styles.round_wrapper}>
									<div className={`radius ${is_read === 0 ? styles.round : styles.unread}`} />
								</div>
								<div>
									{message.substring(0, message.indexOf('job') + 3)}
									<span className='primary-color'>{message.substring(message.indexOf('job') + 3, message.indexOf('has'))}</span>
									{message.substring(message.indexOf('has'))}
									<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
								</div>
							</div>
						</div>
					</a>
				</Link>
			) : (
				notification_type === 'chat' && (
					<Link href={`/dashboard/messages?name=${clinic_slug}`}>
						<a
							style={{ marginBottom: '.5rem', width: '100%' }}
							onClick={() => {
								getStatus(id)

								if (Listingtype !== 'dashboard') {
									setshowNotifications(false)
									setTimeout(() => {
										setnotificationData([])
									}, 300)
								}
							}}
						>
							<div className={`white-bg ${Listingtype === 'dashboard' ? styles.border : undefined} ${styles.header_padding} ${styles.notification} `}>
								<div className={styles.main_content}>
									<div className={styles.round_wrapper}>
										<div className={`radius ${is_read === 0 ? styles.round : styles.unread}`} />
									</div>
									<div>
										{message.substring(0, message.indexOf('from') + 4)} <span className='primary-color'>{message.substring(message.indexOf('from') + 5)}</span>
										<p className={`${styles.order_time} ${styles.created_at}`}>{created_time}</p>
									</div>
								</div>
							</div>
						</a>
					</Link>
				)
			)}
		</>
	)
}

export default NotificationListing
