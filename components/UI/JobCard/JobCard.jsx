import React, { useContext, useEffect, useState } from 'react'
import styles from './JobCard.module.css'
import { vetProBaseApiUrl, vetProImgApiUrl } from '../../../utils/config'
import { lockScroll } from '../../../utils/scrollLock'
import axios from 'axios'
import { DarkLoader } from '../../Loader/Loader'
import WishlistIcon from '../../UI/WishlistIcon/WishlistIcon'
import ImgWithLoader from '../ImgWithLoader/ImgWithLoader'
import ApplyBtns from './ApplyBtns/ApplyBtns'
import imgplaceholder from '../../../public/imgs/no-job-img.png'
import { DateTime } from 'luxon'
import getDate from '../../../utils/getDate'
import { GlobalProvider } from '../../../context/AppProvider'
// import getDate from '../../../utils/getDate'

const JobCard = ({ jobdata, setModalData, setModal, setjobModal, session, status, setjobModalData, wishListIds, setwishListIds, wishlistType, setwishlistdata, jobAppliedIds, pageType, jobResp }) => {
	const [dataLoading, setdataLoading] = useState(false)
	const { locationtime, ipTime } = useContext(GlobalProvider)

	// const [userIP, setuserIP] = useState(null)
	// const [ipTime, setipTime] = useState(null)

	let userChatDateTime
	let userUTCTime
	let userTzDateTime
	let userDateTime
	let userDate
	let userTime
	let userTime12Hours
	let userMed

	if (pageType === 'applied') {
		if (navigator?.userAgent?.match(/safari/i) && !navigator?.userAgent?.match(/chrome|chromium|crios/i)) {
			userChatDateTime = new Date(jobdata?.applied_time?.replace(' UTC ', ' ').replace(' (+00:00)', 'Z')).toISOString()
		} else {
			userChatDateTime = new Date(jobdata?.applied_time).toISOString()
		}

		userUTCTime = DateTime.fromISO(userChatDateTime, { zone: 'utc' })
		userTzDateTime = userUTCTime.setZone(locationtime?.timeZone || ipTime?.timeZone)

		userDateTime = userTzDateTime.toISO()
		userDate = userDateTime?.slice(0, 10)
		userTime = userDateTime?.slice(11, 16)

		userTime12Hours =
			userTime.slice(0, 2) > 12 ? (userTime.slice(0, 2) - 12 === 0 ? 12 + userTime.slice(2) : userTime.slice(0, 2) - 12 < 10 ? `0${userTime.slice(0, 2) - 12}${userTime.slice(2)}` : `${userTime.slice(0, 2) - 12}${userTime.slice(2)}`) : userTime.slice(0, 2) == 0 ? 12 + userTime.slice(2) : userTime

		userMed = userTime.slice(0, 2) / 12 >= 1 ? 'PM' : 'AM'
	}

	const handleClick = async (slug) => {
		setdataLoading(true)
		try {
			const res = await axios.get(`${vetProBaseApiUrl}/vetpro360-jobs/${slug}`, {
				headers: {
					type: session?.id
				}
			})
			setModalData(res?.data?.data)
			setModal(true)
			lockScroll()
		} catch (error) {
			console.error('Error fetching job data:', error)
		}
		setdataLoading(false)
	}

	const jobModalHandler = async (jobdata) => {
		setjobModalData({
			already_applied: jobdata?.already_applied,
			userDataExists: jobdata?.next_step,
			data: jobdata
		})
		setjobModal(true)
		lockScroll()
	}

	// ip address
	// const getClientIp = async () => {
	// 	try {
	// 		const response = await fetch('https://api.ipify.org?format=json')
	// 		const data = await response.json()
	// 		setuserIP(data?.ip)

	// 		getTimeIp(data?.ip)
	// 	} catch (error) {
	// 		console.error('Error fetching IP address:', error)
	// 	}
	// }

	// Get Time Based on IP
	// const getTimeIp = async (ip) => {
	// 	try {
	// 		const response = await fetch(`https://timeapi.io/api/time/current/ip?ipAddress=${ip}`)
	// 		const data = await response.json()
	// 		setipTime(data)
	// 	} catch (error) {
	// 		console.error('Error fetching IP address time:', error)
	// 	}
	// }

	// useEffect(() => {
	// 	getClientIp()
	// }, [])

	return (
		<div className={`${styles.jobCard} sml-shadow radius`}>
			<div>
				{session?.id && pageType !== 'applied' && <WishlistIcon className={styles.wishlist} session={session} id={jobdata?.id} userId={session?.id} wishListIds={wishListIds} setwishListIds={setwishListIds} wishlistType={wishlistType} setwishlistdata={setwishlistdata} />}

				<div className={styles.job_img}>
					<ImgWithLoader src={jobdata?.image !== null ? `${vetProImgApiUrl.jobs.img}/${jobdata?.image}` : imgplaceholder} bg='bg' className={styles.img} layout='fill' alt={jobdata?.title} />
				</div>

				<div className={styles.bestMatchestitle}>
					<h4 className={styles.headingtxt}>{jobdata?.title}</h4>
					<p className={styles.clinicnametxt}>{jobdata?.vendor?.name}</p>

					{jobdata?.location && (
						<p className={styles.locationtxt}>
							{' '}
							<svg width={16} height={16} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
								<path
									d='M8 4.41667C6.02393 4.41667 4.41667 6.02393 4.41667 8C4.41667 9.97607 6.02393 11.5833 8 11.5833C9.97607 11.5833 11.5833 9.97607 11.5833 8C11.5833 6.02393 9.97607 4.41667 8 4.41667ZM8 10.4167C6.6674 10.4167 5.58333 9.3326 5.58333 8C5.58333 6.6674 6.6674 5.58333 8 5.58333C9.3326 5.58333 10.4167 6.6674 10.4167 8C10.4167 9.3326 9.3326 10.4167 8 10.4167ZM15.6667 7.41667H14.8919C14.6109 4.06681 11.9332 1.38908 8.58333 1.10814V0.333333C8.58333 0.0112616 8.32207 -0.25 8 -0.25C7.67793 -0.25 7.41667 0.0112623 7.41667 0.333333V1.10814C4.06681 1.38908 1.38908 4.06681 1.10814 7.41667H0.333333C0.0112623 7.41667 -0.25 7.67793 -0.25 8C-0.25 8.32207 0.0112616 8.58333 0.333333 8.58333H1.10814C1.38908 11.9332 4.06681 14.6109 7.41667 14.8919V15.6667C7.41667 15.9887 7.67793 16.25 8 16.25C8.32207 16.25 8.58333 15.9887 8.58333 15.6667V14.8919C11.9332 14.6109 14.6109 11.9326 14.8919 8.58333H15.6667C15.9887 8.58333 16.25 8.32207 16.25 8C16.25 7.67793 15.9887 7.41667 15.6667 7.41667ZM8 13.75C4.83005 13.75 2.25 11.1706 2.25 8C2.25 4.82942 4.83005 2.25 8 2.25C11.1699 2.25 13.75 4.82942 13.75 8C13.75 11.1706 11.1699 13.75 8 13.75Z'
									fill='#FC5A5A'
									stroke='#FC5A5A'
									strokeWidth='0.5'
								/>
							</svg>
							{jobdata?.location}
						</p>
					)}
				</div>

				<div className={styles.job_info}>
					{jobdata?.job_preference?.position && (
						<div className={styles.location}>
							{' '}
							<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 22' fill='#BC6EE3' className='size-6'>
								<path
									fillRule='evenodd'
									d='M7.5 5.25a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0 1 12 15.75c-2.73 0-5.357-.442-7.814-1.259-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 0 1 7.5 5.455V5.25Zm7.5 0v.09a49.488 49.488 0 0 0-6 0v-.09a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5Zm-3 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z'
									clipRule='evenodd'
								/>
								<path d='M3 18.4v-2.796a4.3 4.3 0 0 0 .713.31A26.226 26.226 0 0 0 12 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 0 1-6.477-.427C4.047 21.128 3 19.852 3 18.4Z' />
							</svg>
							<span className='semibold-text black-color' style={{ marginRight: '4px' }}>
								Position Type:
							</span>{' '}
							{jobdata?.job_preference?.position}
						</div>
					)}
					{jobdata?.shift?.length > 0 && (
						<div className={styles.location}>
							{' '}
							<svg width={16} height={16} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
								<g clipPath='url(#clip0_498_76)'>
									<path
										d='M-8.51105e-05 5.99992C-8.51105e-05 5.63192 0.298582 5.33326 0.666582 5.33326H2.07192C2.16991 4.75059 2.38658 4.18592 2.74258 3.68592L1.75725 2.70059C1.49658 2.43992 1.49658 2.01859 1.75725 1.75792C2.01792 1.49726 2.43925 1.49726 2.69991 1.75792L3.68525 2.74326C4.18591 2.38726 4.75058 2.17059 5.33258 2.07259V0.666589C5.33258 0.298589 5.63125 -7.74811e-05 5.99925 -7.74811e-05C6.36725 -7.74811e-05 6.66591 0.298589 6.66591 0.666589V2.07192C7.24858 2.16992 7.81592 2.38259 8.31725 2.73926L9.29925 1.75726C9.55992 1.49659 9.98125 1.49659 10.2419 1.75726C10.5026 2.01792 10.5026 2.43926 10.2419 2.69992L2.64192 10.2999C2.51191 10.4299 2.34125 10.4953 2.17058 10.4953C1.99992 10.4953 1.82925 10.4299 1.69925 10.2999C1.43858 10.0393 1.43858 9.61792 1.69925 9.35725L2.73925 8.31726C2.38258 7.81659 2.16991 7.24926 2.07192 6.66592H0.666582C0.298582 6.66592 -8.51105e-05 6.36726 -8.51105e-05 5.99926V5.99992ZM15.8046 0.195256C15.5439 -0.0654108 15.1226 -0.0654108 14.8619 0.195256L0.195248 14.8619C-0.0654184 15.1226 -0.0654184 15.5439 0.195248 15.8046C0.325248 15.9346 0.495915 15.9999 0.666582 15.9999C0.837248 15.9999 1.00791 15.9346 1.13791 15.8046L15.8046 1.13792C16.0652 0.877256 16.0652 0.455922 15.8046 0.195256ZM15.6159 7.49792C15.8292 7.39792 15.9746 7.19259 15.9972 6.95792C16.0199 6.72259 15.9166 6.49392 15.7259 6.35526C15.1539 5.93859 14.5039 5.64459 13.7946 5.47859C13.5712 5.42659 13.3346 5.49326 13.1719 5.65659L7.57725 11.2506C7.41458 11.4133 7.34725 11.6486 7.39925 11.8726C7.96125 14.3033 10.0972 15.9999 12.5939 15.9999C13.7239 15.9999 14.8072 15.6466 15.7252 14.9779C15.9159 14.8393 16.0192 14.6093 15.9966 14.3753C15.9739 14.1399 15.8292 13.9353 15.6152 13.8346C14.3872 13.2606 13.5932 12.0166 13.5932 10.6666C13.5932 9.31659 14.3872 8.07259 15.6159 7.49792Z'
										fill='#BC6EE3'
									/>
								</g>
								<defs>
									<clipPath id='clip0_498_76'>
										<rect width={16} height={16} fill='white' />
									</clipPath>
								</defs>
							</svg>{' '}
							<span className='semibold-text black-color' style={{ marginRight: '4px' }}>
								Shift{jobdata?.shift?.length > 1 ? 's' : ''}:
							</span>
							<div>
								{jobdata?.shift?.map((shift, index) => (
									<span key={index}>
										{shift}
										{jobdata?.shift.length > 1 && index < jobdata?.shift.length - 1 ? <span style={{ marginRight: '3px' }}>,</span> : ''}
									</span>
								))}
							</div>
						</div>
					)}

					{jobdata?.salary && (
						<div className={styles.location}>
							<svg width={16} height={14} viewBox='0 0 16 14' fill='none' xmlns='http://www.w3.org/2000/svg'>
								<path
									d='M12.6667 0.307983H3.33333C1.49533 0.307983 0 1.80332 0 3.64132V10.308C0 12.146 1.49533 13.6413 3.33333 13.6413H12.6667C14.5047 13.6413 16 12.146 16 10.308V3.64132C16 1.80332 14.5047 0.307983 12.6667 0.307983ZM6.66667 10.3333H2.66667C2.298 10.3333 2 10.0346 2 9.66665C2 9.29865 2.298 8.99998 2.66667 8.99998H6.66667C7.03533 8.99998 7.33333 9.29865 7.33333 9.66665C7.33333 10.0346 7.03533 10.3333 6.66667 10.3333ZM6.66667 7.66665H2.66667C2.298 7.66665 2 7.36798 2 6.99998C2 6.63198 2.298 6.33332 2.66667 6.33332H6.66667C7.03533 6.33332 7.33333 6.63198 7.33333 6.99998C7.33333 7.36798 7.03533 7.66665 6.66667 7.66665ZM6.66667 4.99998H2.66667C2.298 4.99998 2 4.70132 2 4.33332C2 3.96532 2.298 3.66665 2.66667 3.66665H6.66667C7.03533 3.66665 7.33333 3.96532 7.33333 4.33332C7.33333 4.70132 7.03533 4.99998 6.66667 4.99998ZM12 10.3333C12 10.7013 11.702 11 11.3333 11C10.9647 11 10.6667 10.7013 10.6667 10.3333H10.488C9.77667 10.3333 9.11267 9.95065 8.756 9.33398C8.57133 9.01532 8.68067 8.60798 8.99867 8.42332C9.318 8.23865 9.72533 8.34798 9.90933 8.66665C10.0287 8.87198 10.25 8.99998 10.4873 8.99998H11.9993C12.3673 8.99998 12.666 8.70065 12.666 8.33332C12.666 8.08132 12.4853 7.86798 12.2367 7.82665L10.2093 7.48865C9.31467 7.33998 8.666 6.57332 8.666 5.66665C8.666 4.56398 9.56333 3.66665 10.666 3.66665C10.666 3.29865 10.964 2.99998 11.3327 2.99998C11.7013 2.99998 11.9993 3.29865 11.9993 3.66665H12.178C12.8893 3.66665 13.5533 4.04932 13.91 4.66598C14.0947 4.98465 13.9853 5.39198 13.6673 5.57665C13.3467 5.76065 12.9393 5.65132 12.7567 5.33332C12.6373 5.12798 12.416 4.99998 12.1787 4.99998H10.6667C10.2987 4.99998 10 5.29865 10 5.66665C10 5.91865 10.1807 6.13198 10.4293 6.17332L12.4567 6.51132C13.3513 6.65998 14 7.42665 14 8.33332C14 9.43598 13.1027 10.3333 12 10.3333Z'
									fill='#BC6EE3'
								/>
							</svg>
							<span className='semibold-text black-color' style={{ marginRight: '4px' }}>
								Pay Rate:
							</span>{' '}
							{`$${jobdata?.salary} per hour`}
						</div>
					)}
					{jobdata?.required_experience_title && (
						<div className={styles.location}>
							{' '}
							<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 22 22' fill='#BC6EE3' className='size-6'>
								<path
									fillRule='evenodd'
									d='M7.5 5.25a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v.205c.933.085 1.857.197 2.774.334 1.454.218 2.476 1.483 2.476 2.917v3.033c0 1.211-.734 2.352-1.936 2.752A24.726 24.726 0 0 1 12 15.75c-2.73 0-5.357-.442-7.814-1.259-1.202-.4-1.936-1.541-1.936-2.752V8.706c0-1.434 1.022-2.7 2.476-2.917A48.814 48.814 0 0 1 7.5 5.455V5.25Zm7.5 0v.09a49.488 49.488 0 0 0-6 0v-.09a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5Zm-3 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z'
									clipRule='evenodd'
								/>
								<path d='M3 18.4v-2.796a4.3 4.3 0 0 0 .713.31A26.226 26.226 0 0 0 12 17.25c2.892 0 5.68-.468 8.287-1.335.252-.084.49-.189.713-.311V18.4c0 1.452-1.047 2.728-2.523 2.923-2.12.282-4.282.427-6.477.427a49.19 49.19 0 0 1-6.477-.427C4.047 21.128 3 19.852 3 18.4Z' />
							</svg>
							<span className='semibold-text black-color' style={{ marginRight: '4px' }}>
								Experience:
							</span>{' '}
							{jobdata?.required_experience_title}
						</div>
					)}
					{(jobdata?.asap || jobdata?.application_end_time) && (
						<div className={styles.location}>
							<svg width={16} height={16} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
								<path
									d='M12 8C9.794 8 8 9.794 8 12C8 14.206 9.794 16 12 16C14.206 16 16 14.206 16 12C16 9.794 14.206 8 12 8ZM12 9.33333C12.7367 9.33333 13.3333 9.93 13.3333 10.6667C13.3333 11.4033 12.7367 12 12 12C11.2633 12 10.6667 11.4033 10.6667 10.6667C10.6667 9.93 11.2633 9.33333 12 9.33333ZM14 13.762C13.5107 14.3167 12.796 14.6667 12 14.6667C11.204 14.6667 10.4893 14.316 10 13.762V13.6667C10 13.1147 10.448 12.6667 11 12.6667H13C13.552 12.6667 14 13.1147 14 13.6667V13.762ZM0 5.33333V4.66667C0 2.82867 1.49533 1.33333 3.33333 1.33333H4V0.666667C4 0.298667 4.29867 0 4.66667 0C5.03467 0 5.33333 0.298667 5.33333 0.666667V1.33333H10.6667V0.666667C10.6667 0.298667 10.9653 0 11.3333 0C11.7013 0 12 0.298667 12 0.666667V1.33333H12.6667C14.5047 1.33333 16 2.82867 16 4.66667V5.33333H0ZM8.47267 16H3.33333C1.49533 16 0 14.5047 0 12.6667V6.66667H12C9.05467 6.66667 6.66667 9.05467 6.66667 12C6.66667 13.5933 7.36533 15.0227 8.47267 16Z'
									fill='#BC6EE3'
								/>
							</svg>
							<span className='semibold-text black-color' style={{ marginRight: '4px' }}>
								Hiring:
							</span>{' '}
							{jobdata?.asap === true ? 'ASAP' : jobdata?.application_end_time}
						</div>
					)}

					{pageType === 'applied' && (
						<>
							{jobdata?.applied_time && (
								<div className={styles.location}>
									<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='#BC6EE3'>
										<path fillRule='evenodd' d='M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z' clipRule='evenodd' />
									</svg>
									Applied Date: {`${getDate(userDate)} ${userTime12Hours} ${userMed}`}
									{/* {jobdata?.applied_time?.slice(0, 8)} 
							{jobdata?.applied_time?.slice(-8)} */}
								</div>
							)}

							{jobResp && (
								<div className={styles.location} style={{ marginTop: '-0.5rem' }}>
									<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='#BC6EE3'>
										<path d='M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z' />
										<path
											fillRule='evenodd'
											d='M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z'
											clipRule='evenodd'
										/>
									</svg>
									Apply Status: <button className='sml-btn gradient-btn'>{jobResp}</button>
								</div>
							)}
						</>
					)}
				</div>
			</div>

			<div className={styles.buttons}>
				{pageType !== 'applied' && <ApplyBtns session={session} status={status} jobdata={jobdata} jobAppliedIds={jobAppliedIds} jobModalHandler={jobModalHandler} />}

				<button className='sml-btn white-btn primary-border' onClick={() => handleClick(jobdata?.slug)}>
					<svg width={16} height={16} viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
						<g clipPath='url(#clip0_502_97)'>
							<path
								d='M5.33333 10.6667C5.33333 11.2187 4.88533 11.6667 4.33333 11.6667C3.78133 11.6667 3.33333 11.2187 3.33333 10.6667C3.33333 10.1147 3.78133 9.66667 4.33333 9.66667C4.88533 9.66667 5.33333 10.1147 5.33333 10.6667ZM4.33333 3C3.78133 3 3.33333 3.448 3.33333 4C3.33333 4.552 3.78133 5 4.33333 5C4.88533 5 5.33333 4.552 5.33333 4C5.33333 3.448 4.88533 3 4.33333 3ZM4.33333 6.33333C3.78133 6.33333 3.33333 6.78133 3.33333 7.33333C3.33333 7.88533 3.78133 8.33333 4.33333 8.33333C4.88533 8.33333 5.33333 7.88533 5.33333 7.33333C5.33333 6.78133 4.88533 6.33333 4.33333 6.33333ZM12.6667 0H3.33333C1.49533 0 0 1.49533 0 3.33333V12C0 13.838 1.49533 15.3333 3.33333 15.3333H5.33333C5.70133 15.3333 6 15.0353 6 14.6667C6 14.298 5.70133 14 5.33333 14H3.33333C2.23067 14 1.33333 13.1027 1.33333 12V3.33333C1.33333 2.23067 2.23067 1.33333 3.33333 1.33333H12.6667C13.7693 1.33333 14.6667 2.23067 14.6667 3.33333V9.33333C14.6667 9.702 14.9653 10 15.3333 10C15.7013 10 16 9.702 16 9.33333V3.33333C16 1.49533 14.5047 0 12.6667 0ZM7.33333 4.66667H12C12.368 4.66667 12.6667 4.368 12.6667 4C12.6667 3.632 12.368 3.33333 12 3.33333H7.33333C6.96533 3.33333 6.66667 3.632 6.66667 4C6.66667 4.368 6.96533 4.66667 7.33333 4.66667ZM7.33333 8H12C12.368 8 12.6667 7.70133 12.6667 7.33333C12.6667 6.96533 12.368 6.66667 12 6.66667H7.33333C6.96533 6.66667 6.66667 6.96533 6.66667 7.33333C6.66667 7.70133 6.96533 8 7.33333 8ZM15.8033 12.366C16.064 12.7513 16.064 13.2487 15.8033 13.634C15.206 14.5173 13.8307 16 11.3333 16C8.836 16 7.46067 14.5173 6.86267 13.634C6.602 13.248 6.602 12.7507 6.86267 12.366C7.46 11.4827 8.83467 10 11.3327 10C13.8307 10 15.206 11.4827 15.8033 12.366ZM14.62 13C14.1333 12.3293 13.1113 11.3333 11.3333 11.3333C9.55533 11.3333 8.53267 12.33 8.04667 13C8.53267 13.6707 9.55533 14.6667 11.3333 14.6667C13.1113 14.6667 14.1333 13.6707 14.62 13ZM11.3333 12C10.7813 12 10.3333 12.448 10.3333 13C10.3333 13.552 10.7813 14 11.3333 14C11.8853 14 12.3333 13.552 12.3333 13C12.3333 12.448 11.8853 12 11.3333 12Z'
								fill='#92929D'
							/>
						</g>
						<defs>
							<clipPath id='clip0_502_97'>
								<rect width={16} height={16} fill='white' />
							</clipPath>
						</defs>
					</svg>
					View {dataLoading && <DarkLoader className={styles.loader} loaderType='sml' />}
				</button>
			</div>
		</div>
	)
}

export default JobCard
