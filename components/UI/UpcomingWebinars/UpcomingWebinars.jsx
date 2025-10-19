import React from 'react'
import styles from './UpcomingWebinars.module.css'
import logo from '/public/icons/white-logo.svg'
import Image from 'next/image'
import { imgApiUrl } from '../../../utils/config'
import Link from 'next/link'
import getDate from '../../../utils/getDate'
import ImgWithLoader from '../ImgWithLoader/ImgWithLoader'
import noImg from '/public/imgs/no-img.webp'
import { useRouter } from 'next/router'

const UpcomingWebinars = ({ speakers, pageType }) => {
	const router = useRouter()
	return (
		<div className={`${styles.upcoming_webinars_wrapper} secondary-bg white-color active-scrollbar`}>
			<div className={styles.logo_wrapper}>
				<Image src={logo} alt='VetandTech' />
			</div>

			{pageType !== 'speakers_details' && (
				<h3 className={`${styles.free_web} semibold-text`}>
					Free Webinars <span className={styles.upcoming_text}>(upcoming)</span>
				</h3>
			)}

			{pageType === 'speakers_details' ? (
				<>
					{speakers[0]?.webinar_speakers?.length > 0 ||
						(speakers[0]?.speaker_past_webinars?.length > 0 && (
							<div className={`${styles.wrapper} ${styles.spkr_dtl_wrapper}`}>
								<ImgWithLoader className={`${styles.speaker_img_wrapper}`} width={100} height={100} src={speakers[0]?.profile !== null ? `${imgApiUrl.speakers.img}/${speakers[0]?.profile}` : noImg} alt={`${speakers[0]?.first_name} ${speakers[0]?.last_name}`} />

								<div className={styles.speaker_detail}>
									<h5 className='semibold-text'>
										{speakers[0]?.first_name} {speakers[0]?.last_name}
									</h5>
									<div className='semibold-text'>{speakers[0]?.credentials}</div>
									{speakers[0]?.institute !== 'null' && <div>{speakers[0]?.institute}</div>}
								</div>
							</div>
						))}

					<h3 className={`${styles.free_web} semibold-text`}>
						Free Webinars <span className={styles.upcoming_text}>(upcoming)</span>
					</h3>

					<div className={`${styles.upcoming_webinars_inner_wrapper} secondary-bg`}>
						{speakers?.length > 0 &&
							speakers?.map((speaker) => {
								const { webinar_speakers, speaker_past_webinars, id } = speaker

								return (
									<div key={id}>
										{webinar_speakers?.length > 0 ? (
											<div className={`${styles.upcoming_webinar}`}>
												{webinar_speakers?.map((upcomingWebinar) => {
													const { start_date, location, id, slug, name, time_zone } = upcomingWebinar
													// const slicedStartDate = getDate(start_date.slice(0, 10))

													const slicedStartTime = start_date.slice(-8)
													const startHourMnt = slicedStartTime.slice(0, 5)
													const startCorrectHourMnt = startHourMnt.slice(0, 2) >= 12 ? startHourMnt.slice(0, 2) - 12 + ':' + startHourMnt.slice(-2) + ' PM' : startHourMnt.slice(0, 2) + ':' + startHourMnt.slice(-2) + ' AM'

													return (
														<div className={styles.webinar_time_wrapper} key={id}>
															<h5 className={styles.name}>{name}</h5>

															<div className={styles.time}>Date: {getDate(start_date)}</div>
															<div className={styles.time}>
																Time: {startCorrectHourMnt} ({time_zone !== null && time_zone})
															</div>
															{location !== null && location !== 'Online' && <address>Location: {location}</address>}
															<Link href={`/webinars/${slug}`}>
																<a className={styles.webinar_link}>
																	<button className='sml-btn black-color'>
																		Webinar
																		<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='w-6 h-6'>
																			<path strokeLinecap='round' strokeLinejoin='round' d='M8.25 4.5l7.5 7.5-7.5 7.5' />
																		</svg>
																	</button>
																</a>
															</Link>
														</div>
													)
												})}
											</div>
										) : (
											<div className={`${styles.no_upcoming} white-color`}>No upcoming webinar</div>
										)}
										<>
											<h3 className={`${styles.free_web} ${styles.past_webinars} semibold-text`}>Past Webinars</h3>

											{speaker_past_webinars?.length > 0 ? (
												speaker_past_webinars?.map((webinar) => {
													const { start_date, location, id, slug, name, time_zone } = webinar
													const slicedStartTime = start_date.slice(-8)
													const startHourMnt = slicedStartTime.slice(0, 5)
													const startCorrectHourMnt = startHourMnt.slice(0, 2) >= 12 ? startHourMnt.slice(0, 2) - 12 + ':' + startHourMnt.slice(-2) + ' PM' : startHourMnt.slice(0, 2) + ':' + startHourMnt.slice(-2) + ' AM'
													return (
														<div className={`${styles.webinar_time_wrapper} ${styles.past_webinar}`} key={id}>
															<h5 className={styles.name}>{name}</h5>

															<div className={styles.time}>Date: {getDate(start_date)}</div>
															<div className={styles.time}>
																Time: {startCorrectHourMnt} ({time_zone !== null && time_zone})
															</div>
															{location !== null && location !== 'Online' && <address>Location: {location}</address>}
															<Link href={`/webinars/${slug}`}>
																<a className={styles.webinar_link}>
																	<button className='sml-btn black-color'>
																		Webinar
																		<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='w-6 h-6'>
																			<path strokeLinecap='round' strokeLinejoin='round' d='M8.25 4.5l7.5 7.5-7.5 7.5' />
																		</svg>
																	</button>
																</a>
															</Link>
														</div>
													)
												})
											) : (
												<div className={styles.no_past_webinar}>No Past Webinar</div>
											)}
										</>
									</div>
								)
							})}
					</div>
				</>
			) : speakers?.length > 0 ? (
				speakers?.map((speaker) => {
					const { start_date, location, id, slug, name, time_zone } = speaker
					// const slicedStartDate = getDate(start_date.slice(0, 10))

					const slicedStartTime = start_date.slice(-8)
					const startHourMnt = slicedStartTime.slice(0, 5)
					const startCorrectHourMnt = startHourMnt.slice(0, 2) >= 12 ? startHourMnt.slice(0, 2) - 12 + ':' + startHourMnt.slice(-2) + ' PM' : startHourMnt.slice(0, 2) + ':' + startHourMnt.slice(-2) + ' AM'

					return (
						<div key={id} className={styles.webinar_container}>
							{speaker?.speaker?.length > 0 &&
								speaker?.speaker?.map((speaker) => {
									const { first_name, last_name, credentials, institute, profile, id } = speaker
									return (
										<div key={id} className={`${styles.wrapper} ${styles.webianr_speaker}`}>
											<ImgWithLoader
												className={`${styles.speaker_img_wrapper}`}
												width={100}
												height={100}
												src={profile !== null ? `${imgApiUrl.speakers.img}/${profile}` : noImg}
												alt={`
									${first_name} ${last_name}
								`}
											/>

											<div className={styles.speaker_detail}>
												<h5 className='semibold-text'>
													{first_name} {last_name}
												</h5>
												<div className='semibold-text'>{credentials}</div>
												{institute !== 'null' && <div>{institute}</div>}
											</div>
										</div>
									)
								})}
							<div className={styles.webinar_time_wrapper} key={id}>
								<h5 className={styles.name}>{name}</h5>

								<div className={styles.time}>Date: {getDate(start_date)}</div>
								<div className={styles.time}>
									Time: {startCorrectHourMnt} ({time_zone !== null && time_zone})
								</div>
								{location !== null && location !== 'Online' && <address>Location: {location}</address>}
								<Link href={`/webinars/${slug}`}>
									<a className={styles.webinar_link}>
										<button className='sml-btn'>
											Webinar
											<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='w-6 h-6'>
												<path strokeLinecap='round' strokeLinejoin='round' d='M8.25 4.5l7.5 7.5-7.5 7.5' />
											</svg>
										</button>
									</a>
								</Link>
							</div>
						</div>
					)
				})
			) : (
				<div className={`${styles.no_upcoming} white-color`}>No upcoming webinar</div>
			)}
		</div>
	)
}

export default UpcomingWebinars
