import Image from 'next/image'
import React from 'react'
import styles from './WebinarsCard.module.css'
import { imgApiUrl } from '../../../utils/config'
import Link from 'next/link'
import getDate from '../../../utils/getDate'
import { useRouter } from 'next/router'
import ImgWithLoader from '../../UI/ImgWithLoader/ImgWithLoader'
import noImg from '/public/imgs/webianr-no-img.png'

const WebinarsCard = ({ data, className = '' }) => {
	const { location, name, start_date, slug, image, time_zone } = data

	const router = useRouter()

	// const slicedStartDate = getDate(start_date.slice(0, 10))
	// const slicedEndDate = getDate(end_date.slice(0, 10))

	const slicedStartTime = start_date?.slice(-8)
	const startHourMnt = slicedStartTime?.slice(0, 5)
	const startCorrectHourMnt = (startHourMnt?.slice(0, 2) > 12 ? startHourMnt?.slice(0, 2) - 12 + ':' + startHourMnt?.slice(-2) : startHourMnt?.slice(0, 2) + ':' + startHourMnt?.slice(-2)) + `${startHourMnt?.slice(0, 2) < 12 ? ' AM' : ' PM'}`

	// const slicedEndTime = end_date.slice(-8)
	// const endHourMnt = slicedEndTime.slice(0, 5)
	// const endCorrectHourMnt = endHourMnt.slice(0, 2) >= 12 ? endHourMnt.slice(0, 2) - 12 + ':' + endHourMnt.slice(-2) + ' PM' : endHourMnt + ' AM'

	return router.pathname !== '/mobile' ? (
		<Link href={`/webinars/${slug}`}>
			<a className={`${styles.webinar_card} ${className} radius white-bg gray-color`}>
				<ImgWithLoader loaderType='sml' lazyBoundary='400px' className={`${styles.eventimg_wrapper} radius`} layout='fill' src={image !== null ? `${imgApiUrl.webinars.img}/${image}` : noImg} alt={name} />

				<h5 className={`${styles.name} secondary-color`}>{name}</h5>
				{start_date && (
					<div className={styles.start_date}>
						<span>Date:</span> {getDate(start_date)}
					</div>
				)}

				{start_date && (
					<div className={styles.start_date}>
						<span>Time:</span> {startCorrectHourMnt} ({time_zone !== null && time_zone})
					</div>
				)}

				{location !== null && location !== undefined && location !== 'Online' && (
					<address>
						<span className='semibold-text'>Location :</span> {location}
					</address>
				)}
			</a>
		</Link>
	) : (
		<div className={`${styles.webinar_card} ${className} radius white-bg gray-color`}>
			<ImgWithLoader loaderType='sml' lazyBoundary='400px' className={`${styles.eventimg_wrapper} radius`} layout='fill' src={image !== null ? `${imgApiUrl.webinars.img}/${image}` : noImg} alt={name} />

			<h5 className={`${styles.name} secondary-color`}>{name}</h5>
			{start_date && (
				<div className={styles.start_date}>
					<span>Date:</span> {getDate(start_date)}
				</div>
			)}

			{start_date && (
				<div className={styles.start_date}>
					<span>Time:</span> {startCorrectHourMnt} ({time_zone !== null && time_zone})
				</div>
			)}

			{location !== null && location !== undefined && location !== 'Online' && (
				<address>
					<span className='semibold-text'>Location :</span> {location}
				</address>
			)}
		</div>
	)
}

export default WebinarsCard
