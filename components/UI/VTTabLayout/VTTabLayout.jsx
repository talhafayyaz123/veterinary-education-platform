import React, { useEffect, useState } from 'react'
import styles from './VTTabLayout.module.css'
import Wave from '../Wave/Wave'
import { useRouter } from 'next/router'
import { LiteLoader } from '../../Loader/Loader'
import Link from 'next/link'

const VTTabLayout = ({ children, className, loading, nextStep }) => {
	const [userNextStep, setuserNextStep] = useState()

	const router = useRouter()

	useEffect(() => {
		setuserNextStep(nextStep)
	}, [userNextStep, router?.asPath])

	return (
		<section className={`${styles.container} lp-gradient ${className}`}>
			<LiteLoader className={`${loading ? 'show-bd' : 'hide-bd'} modal-bg`} />
			<Wave />
			<div className='sml-sec-container'>
				<div className='inner-sec-p'>
					<div className={`white-bg shadow radius ${styles.tabs_wrapper}`}>
						{/* signup */}
						<div className={styles.tab}>
							<div className={`primary-bg white-color full-radius ${styles.num}`}>1</div>
							<div className={`${styles.tab_heading} primary-color`}>Sign up</div>
							<div className={styles.bars}>
								<div className={`primary-bg radius ${styles.bar}`} />
								<div className={`primary-bg radius ${styles.bar}`} />
								<div className={`primary-bg radius ${styles.bar}`} />
							</div>
						</div>

						{/* availability */}
						{nextStep === 'profile-complete' && router?.pathname !== '/vt-availability' ? (
							<Link href='/vt-availability'>
								<a>
									<div className={`${styles.tab} ${router?.pathname === '/vt-availability' ? styles.not_hide : undefined}`}>
										<div className={`${router?.pathname !== '/vt-availability' ? 'primary-bg' : 'primary-border'} ${router?.pathname !== '/vt-availability' ? 'white-color' : 'primary-color'} full-radius semibold-text ${styles.num}`}>2</div>
										<div className={`${styles.tab_heading} primary-color`}>Availability</div>
										<div className={styles.bars}>
											<div className={`primary-bg radius ${styles.bar}`} />
											<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: router?.pathname !== '/vt-availability' || nextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: router?.pathname !== '/vt-availability' || nextStep == 'profile-complete' ? 1 : 0.5 }} />
										</div>
									</div>
								</a>
							</Link>
						) : (
							<div className={`${styles.tab}  ${router?.pathname === '/vt-availability' ? styles.not_hide : undefined}`}>
								<div className={`${router?.pathname !== '/vt-availability' ? 'primary-bg' : 'primary-border'} ${router?.pathname !== '/vt-availability' ? 'white-color' : 'primary-color'} full-radius semibold-text ${styles.num}`}>2</div>
								<div className={`${styles.tab_heading} primary-color`}>Availability</div>
								<div className={styles.bars}>
									<div className={`primary-bg radius ${styles.bar}`} />
									<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: router?.pathname !== '/vt-availability' || nextStep == 'profile-complete' ? 1 : 0.5 }} />
									<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: router?.pathname !== '/vt-availability' || nextStep == 'profile-complete' ? 1 : 0.5 }} />
								</div>
							</div>
						)}

						{/* preferences */}
						{nextStep === 'profile-complete' && router?.pathname !== '/vt-preferences' ? (
							<Link href='/vt-preferences'>
								<a>
									<div className={`${styles.tab} ${!((router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || (nextStep === 'profile-complete' && router?.pathname !== '/vt-preferences')) ? styles.not_hide : undefined}`}>
										<div
											className={`${(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-preferences') ? 'primary-bg' : 'primary-border'} ${
												(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-preferences') ? 'white-color' : 'primary-color'
											} full-radius semibold-text ${styles.num}`}
										>
											3
										</div>
										<div className={`${styles.tab_heading} primary-color`}>Preferences</div>
										<div className={styles.bars}>
											<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: router?.pathname !== '/vt-availability' || nextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || nextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || nextStep == 'profile-complete' ? 1 : 0.5 }} />
										</div>
									</div>
								</a>
							</Link>
						) : (
							<div className={`${styles.tab} ${router?.pathname === '/vt-preferences' ? styles.not_hide : undefined}`}>
								<div
									className={`${(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-preferences') ? 'primary-bg' : 'primary-border'} ${
										(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-preferences') ? 'white-color' : 'primary-color'
									} full-radius semibold-text ${styles.num}`}
								>
									3
								</div>
								<div className={`${styles.tab_heading} primary-color`}>Preferences</div>
								<div className={styles.bars}>
									<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: router?.pathname !== '/vt-availability' || nextStep == 'profile-complete' ? 1 : 0.5 }} />
									<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || nextStep == 'profile-complete' ? 1 : 0.5 }} />
									<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || nextStep == 'profile-complete' ? 1 : 0.5 }} />
								</div>
							</div>
						)}

						{/* experience */}
						{nextStep === 'profile-complete' && router?.pathname !== '/vt-experience' ? (
							<Link href='/vt-experience'>
								<a>
									<div className={`${styles.tab} ${!((router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-experience')) ? styles.not_hide : undefined}`}>
										<div
											className={`${(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-experience') ? 'primary-bg' : 'primary-border'} ${
												(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-experience') ? 'white-color' : 'primary-color'
											} full-radius semibold-text ${styles.num}`}
										>
											4
										</div>
										<div className={`${styles.tab_heading} primary-color`}>Experience</div>
										<div className={styles.bars}>
											<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || nextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || nextStep == 'profile-complete' ? 1 : 0.5 }} />
											<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || nextStep == 'profile-complete' ? 1 : 0.5 }} />
										</div>
									</div>
								</a>
							</Link>
						) : (
							<div className={`${styles.tab} ${router?.pathname === '/vt-experience' ? styles.not_hide : undefined}`}>
								<div
									className={`${(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-experience') ? 'primary-bg' : 'primary-border'} ${
										(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-experience') ? 'white-color' : 'primary-color'
									} full-radius semibold-text ${styles.num}`}
								>
									4
								</div>
								<div className={`${styles.tab_heading} primary-color`}>Experience</div>
								<div className={styles.bars}>
									<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences') || nextStep == 'profile-complete' ? 1 : 0.5 }} />
									<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || nextStep == 'profile-complete' ? 1 : 0.5 }} />
									<div className={`primary-bg radius ${styles.bar}`} style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || nextStep == 'profile-complete' ? 1 : 0.5 }} />
								</div>
							</div>
						)}

						{/* qualifications */}
						{nextStep === 'profile-complete' && router?.pathname !== '/vt-qualifications' ? (
							<Link href='/vt-qualifications'>
								<a>
									<div
										className={`${styles.tab} ${
											!((router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-qualifications'))
												? styles.not_hide
												: undefined
										}`}
									>
										<div
											className={`${
												(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-qualifications')
													? 'primary-bg'
													: 'primary-border'
											} ${
												(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-qualifications')
													? 'white-color'
													: 'primary-color'
											} full-radius semibold-text ${styles.num}`}
										>
											5
										</div>
										<div className={`${styles.tab_heading} primary-color`}>Qualifications</div>
										<div className={styles.bars}>
											<div
												className={`primary-bg radius ${styles.bar}`}
												style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-qualifications') ? 1 : 0.5 }}
											/>
											<div
												className={`primary-bg radius ${styles.bar}`}
												style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || nextStep == 'profile-complete' ? 1 : 0.5 }}
											/>
											<div
												className={`primary-bg radius ${styles.bar}`}
												style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || nextStep == 'profile-complete' ? 1 : 0.5 }}
											/>
										</div>
									</div>
								</a>
							</Link>
						) : (
							<div className={`${styles.tab} ${router?.pathname === '/vt-qualifications' ? styles.not_hide : undefined}`}>
								<div
									className={`${
										(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-qualifications')
											? 'primary-bg'
											: 'primary-border'
									} ${
										(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-qualifications')
											? 'white-color'
											: 'primary-color'
									} full-radius semibold-text ${styles.num}`}
								>
									5
								</div>
								<div className={`${styles.tab_heading} primary-color`}>Qualifications</div>
								<div className={styles.bars}>
									<div
										className={`primary-bg radius ${styles.bar}`}
										style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-qualifications') ? 1 : 0.5 }}
									/>
									<div
										className={`primary-bg radius ${styles.bar}`}
										style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || nextStep == 'profile-complete' ? 1 : 0.5 }}
									/>
									<div
										className={`primary-bg radius ${styles.bar}`}
										style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || nextStep == 'profile-complete' ? 1 : 0.5 }}
									/>
								</div>
							</div>
						)}

						{/* about */}
						{nextStep === 'profile-complete' && router?.pathname !== '/vt-about' ? (
							<Link href='/vt-about'>
								<a>
									<div className={`${styles.tab} ${!(nextStep == 'profile-complete' && router?.pathname !== '/vt-about') ? styles.not_hide : undefined}`}>
										<div
											className={`${
												(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications' && router?.pathname !== '/vt-about') ||
												(nextStep == 'profile-complete' && router?.pathname !== '/vt-about')
													? 'primary-bg'
													: 'primary-border'
											} ${
												(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications' && router?.pathname !== '/vt-about') ||
												(nextStep == 'profile-complete' && router?.pathname !== '/vt-about')
													? 'white-color'
													: 'primary-color'
											} full-radius semibold-text ${styles.num}`}
										>
											6
										</div>
										<div className={`${styles.tab_heading} primary-color`}>About</div>
										<div className={styles.bars}>
											<div
												className={`primary-bg radius ${styles.bar}`}
												style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-about') ? 1 : 0.5 }}
											/>
											<div
												className={`primary-bg radius ${styles.bar}`}
												style={{
													opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications' && router?.pathname !== '/vt-about') || nextStep == 'profile-complete' ? 1 : 0.5
												}}
											/>
											<div
												className={`primary-bg radius ${styles.bar}`}
												style={{
													opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications' && router?.pathname !== '/vt-about') || nextStep == 'profile-complete' ? 1 : 0.5
												}}
											/>
										</div>
									</div>
								</a>
							</Link>
						) : (
							<div className={`${styles.tab} ${router?.pathname === '/vt-about' ? styles.not_hide : undefined}`}>
								<div
									className={`${
										(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications' && router?.pathname !== '/vt-about') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-about')
											? 'primary-bg'
											: 'primary-border'
									} ${
										(router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications' && router?.pathname !== '/vt-about') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-about')
											? 'white-color'
											: 'primary-color'
									} full-radius semibold-text ${styles.num}`}
								>
									6
								</div>
								<div className={`${styles.tab_heading} primary-color`}>About</div>
								<div className={styles.bars}>
									<div
										className={`primary-bg radius ${styles.bar}`}
										style={{ opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications') || (nextStep == 'profile-complete' && router?.pathname !== '/vt-about') ? 1 : 0.5 }}
									/>
									<div
										className={`primary-bg radius ${styles.bar}`}
										style={{
											opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications' && router?.pathname !== '/vt-about') || nextStep == 'profile-complete' ? 1 : 0.5
										}}
									/>
									<div
										className={`primary-bg radius ${styles.bar}`}
										style={{
											opacity: (router?.pathname !== '/vt-availability' && router?.pathname !== '/vt-preferences' && router?.pathname !== '/vt-experience' && router?.pathname !== '/vt-qualifications' && router?.pathname !== '/vt-about') || nextStep == 'profile-complete' ? 1 : 0.5
										}}
									/>
								</div>
							</div>
						)}
					</div>

					{/* children */}
					<div className={`white-bg radius shadow inner-sec-p ${styles.wrapper}`}>
						<div className={styles.form}>{children}</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default VTTabLayout
