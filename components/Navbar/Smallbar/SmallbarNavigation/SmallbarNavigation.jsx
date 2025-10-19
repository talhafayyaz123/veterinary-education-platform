import React, { useContext, useEffect, useState } from 'react'
import Link from 'next/link'
import styles from './SmallbarNavigation.module.css'
import { baseApiUrl } from '../../../../utils/config'
import { useRouter } from 'next/router'
import { useSession } from 'next-auth/react'
import { GlobalProvider } from '../../../../context/AppProvider'
import NotificationIcons from '../../../NotificationIcons/NotificationIcons'
import { unlockScroll } from '../../../../utils/scrollLock'

const SmallbarNavigation = ({ setModal }) => {
	const router = useRouter()
	const { data: session, status } = useSession()
	const [animalLinks, setanimalLinks] = useState([])

	const { wishListItemsLength } = useContext(GlobalProvider)

	const [notificationData, setnotificationData] = useState()
	const [showNotifications, setshowNotifications] = useState(false)

	const getanimalLinks = async () => {
		const res = await fetch(`${baseApiUrl}/resources/animals`).then((resp) => resp.json())
		setanimalLinks(res?.animals)
	}
	useEffect(() => {
		getanimalLinks()
	}, [setanimalLinks])

	// close dropdown if clicked elsewhere
	if (typeof window !== 'undefined') {
		let notificationWrapper = document.querySelector('.notification-wrapper')
		document.body.addEventListener('mousedown', (e) => {
			e.stopPropagation()
			if (showNotifications === true) {
				if (!notificationWrapper.contains(e.target)) {
					setshowNotifications(false)
					unlockScroll()
					setTimeout(() => {
						setnotificationData([])
					}, 300)
				}
			} else {
				return
			}
		})
	}

	return (
		<ul className={`${styles.small_header_right_wrapper}`}>
			{/* <li className={`${styles.underline_links} ${router?.asPath === '/vet-tech-news' ? styles.active_nav : undefined}`}>
				{router?.asPath !== '/vet-tech-news' ? (
					<Link href='/vet-tech-news'>
						<a> Vet Tech News </a>
					</Link>
				) : (
					<a> Vet Tech News </a>
				)}
			</li>
			<li className={`${styles.underline_links} ${router?.asPath === '/blogs' ? styles.active_nav : undefined}`}>
				{router?.asPath !== '/blogs' ? (
					<Link href='/blogs'>
						<a> Blogs </a>
					</Link>
				) : (
					<a> Blogs </a>
				)}
			</li> */}

			<li className={`${styles.resources_mega_menu_link} ${styles.underline_links} ${router?.asPath === '/vet-tech-news' ? styles.active_nav : undefined}`}>
				{router?.asPath !== '/vet-tech-news' ? (
					<Link href='/vet-tech-news'>
						<a className={styles.mega_menu_link}>
							<span>Vet Tech News</span>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--white)' width={12} height={12}>
								<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
							</svg>
						</a>
					</Link>
				) : (
					<a className={styles.mega_menu_link}>
						<span>Vet Tech News</span>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--white)' width={12} height={12}>
							<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
						</svg>
					</a>
				)}
				<ul className={`${styles.resouces_mega_menu} ${styles.mega_menu} transition`}>
					<li className={router?.asPath === '/blogs' ? styles.active_nav : undefined}>
						{router?.asPath !== '/blogs' ? (
							<Link href='/blogs'>
								<a>Blogs</a>
							</Link>
						) : (
							<a> Blogs </a>
						)}
					</li>
				</ul>
			</li>
			{/* <li className={`${styles.underline_links} ${router?.asPath === '/webinars' ? styles.active_nav : undefined}`}>
				{router?.asPath !== '/webinars' ? (
					<Link href='/webinars'>
						<a> Webinars </a>
					</Link>
				) : (
					<a> Webinars </a>
				)}
			</li> */}

			<li className={`${styles.resources_mega_menu_link} ${styles.underline_links} ${router?.asPath === '/webinars' ? styles.active_nav : undefined}`}>
				{router?.asPath !== '/webinars' ? (
					<Link href='/webinars'>
						<a className={styles.mega_menu_link}>
							<span>Webinars</span>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--white)' width={12} height={12}>
								<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
							</svg>
						</a>
					</Link>
				) : (
					<a className={styles.mega_menu_link}>
						<span> Webinars</span>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--white)' width={12} height={12}>
							<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
						</svg>
					</a>
				)}
				<ul className={`${styles.resouces_mega_menu} ${styles.mega_menu} transition`}>
					<li className={router?.asPath === '/webinars' ? styles.active_nav : undefined}>
						{router?.asPath !== '/webinars' ? (
							<Link href='/webinars'>
								<a>Live / Upcoming Webinars</a>
							</Link>
						) : (
							<a> Live / Upcoming Webinars </a>
						)}
					</li>
					<li className={router?.asPath === '/past-webinars' ? styles.active_nav : undefined}>
						{router?.asPath !== '/past-webinars' ? (
							<Link href='/past-webinars'>
								<a>Past / On-Demand Webinars</a>
							</Link>
						) : (
							<a> Past / On-Demand Webinars </a>
						)}
					</li>
					<li className={`${styles.underline_links} `} onClick={() => setModal(true)}>
						<a>Request a Certificate</a>
					</li>
				</ul>
			</li>

			{/* <li className={`${styles.underline_links} ${router?.asPath === '/become-a-speaker' ? styles.active_nav : undefined}`}>
				{router?.asPath !== '/become-a-speaker' ? (
					<Link href='/become-a-speaker'>
						<a> Become a Speaker </a>
					</Link>
				) : (
					<a>Become a Speaker</a>
				)}
			</li>

			<li className={`${styles.underline_links} ${router?.asPath === '/speakers' ? styles.active_nav : undefined}`}>
				{router?.asPath !== '/speakers' ? (
					<Link href='/speakers'>
						<a> Speakers </a>
					</Link>
				) : (
					<a>Speakers</a>
				)}
			</li> */}

			<li className={`${styles.resources_mega_menu_link} ${styles.underline_links} ${router?.asPath === '/speakers' ? styles.active_nav : undefined}`}>
				{router?.asPath !== '/speakers' ? (
					<Link href='/speakers'>
						<a className={styles.mega_menu_link}>
							<span>Speakers</span>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--white)' width={12} height={12}>
								<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
							</svg>
						</a>
					</Link>
				) : (
					<a className={styles.mega_menu_link}>
						<span>Speakers</span>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--white)' width={12} height={12}>
							<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
						</svg>
					</a>
				)}

				<ul className={`${styles.resouces_mega_menu} ${styles.mega_menu} transition`}>
					<li className={router?.asPath === '/become-a-speaker' ? styles.active_nav : undefined}>
						{router?.asPath !== '/become-a-speaker' ? (
							<Link href='/become-a-speaker'>
								<a>Become a Speaker</a>
							</Link>
						) : (
							<a>Become a Speaker </a>
						)}
					</li>
				</ul>
			</li>
			{/* <li className={styles.underline_links}>
				<Link href='/pets-of-month'>
					<a> Pets of The Month </a>
				</Link>
			</li> */}
			{/* <li className={styles.underline_links}>
				<Link href='/courses-categories'>
					<a> CE Courses </a>
				</Link>
			</li> */}
			<li className={`${styles.resources_mega_menu_link} ${styles.underline_links} ${router?.asPath === '/resources' ? styles.active_nav : undefined}`}>
				{router?.asPath !== '/resources' ? (
					<Link href='/resources'>
						<a className={styles.mega_menu_link}>
							<span>Vet Resources</span>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--white)' width={12} height={12}>
								<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
							</svg>
						</a>
					</Link>
				) : (
					<a className={styles.mega_menu_link}>
						<span>Vet Resources</span>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--white)' width={12} height={12}>
							<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
						</svg>
					</a>
				)}
				<ul className={`${styles.resouces_mega_menu} ${styles.mega_menu} transition`}>
					<li className={router?.asPath === '/resources/educational-programs' ? styles.active_nav : undefined}>
						{router?.asPath !== '/resources/educational-programs' ? (
							<Link href='/resources/educational-programs'>
								<a>Educational Programs</a>
							</Link>
						) : (
							<a> Educational Programs </a>
						)}
					</li>
					<li className={router?.asPath === '/resources/online-resources' ? styles.active_nav : undefined}>
						{router?.asPath !== '/resources/online-resources' ? (
							<Link href='/resources/online-resources'>
								<a>Online Resources</a>
							</Link>
						) : (
							<a> Online Resources </a>
						)}
					</li>

					<li className={router?.asPath === '/resources/associations' ? styles.active_nav : undefined}>
						{router?.asPath !== '/resources/associations' ? (
							<Link href='/resources/associations'>
								<a>Associations</a>
							</Link>
						) : (
							<a> Associations </a>
						)}
					</li>

					<li className={router?.asPath === '/resources/surgical-procedures' ? styles.active_nav : undefined}>
						{router?.asPath !== '/resources/surgical-procedures' ? (
							<Link href='/resources/surgical-procedures'>
								<a>Surgical Procedures</a>
							</Link>
						) : (
							<a> Surgical Procedures </a>
						)}
					</li>

					<li className={router?.asPath === '/resources/conferences' ? styles.active_nav : undefined}>
						{router?.asPath !== '/resources/conferences' ? (
							<Link href='/resources/conferences'>
								<a>Conferences</a>
							</Link>
						) : (
							<a> Conferences </a>
						)}
					</li>
					<li className={`${styles.desease_sub_menu_wrapper} ${styles.underline_links} ${router?.asPath === '/resources/common-diseases' ? styles.active_nav : undefined}`}>
						{router?.asPath !== '/resources/common-diseases' ? (
							<Link href='/resources/common-diseases'>
								<a>
									<span>Common Diseases</span>
									<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--gray-icon)' width={12} height={12}>
										<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
									</svg>
								</a>
							</Link>
						) : (
							<a>
								<span>Common Diseases</span>
								<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--gray-icon)' width={12} height={12}>
									<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
								</svg>
							</a>
						)}
						<ul className={`${styles.desease_sub_menu} ${styles.mega_menu} transition`}>
							{animalLinks?.map((link, index) => {
								return (
									<li key={index} className={`${styles.underline_links} ${router?.asPath === `/resources/common-diseases/${link?.slug}` ? styles.active_nav : undefined}`}>
										{router?.asPath !== `/resources/common-diseases/${link?.slug}` ? (
											<Link href={`/resources/common-diseases/${link?.slug}`}>
												<a>{link?.name}</a>
											</Link>
										) : (
											<a> {link?.name} </a>
										)}
									</li>
								)
							})}
						</ul>
					</li>
				</ul>
			</li>

			{session ? (
				<li className={`${styles.underline_links} ${router?.asPath?.includes('/pet-badges') ? styles.active_nav : undefined}`}>
					{!router?.asPath?.includes('/pet-badges') ? (
						<Link href={`/dashboard/pet-badges`}>
							<a> Pet Badges </a>
						</Link>
					) : (
						<a>Pet Badges</a>
					)}
				</li>
			) : (
				<li className={`${styles.underline_links} ${router?.asPath?.includes('/pet-badges') ? styles.active_nav : undefined}`}>
					<Link href='/auth/signin?r=pet-badges'>
						<a> Pet Badges </a>
					</Link>
				</li>
			)}

			<li className={`${styles.resources_mega_menu_link} ${styles.underline_links} ${router?.asPath === '/vetpro-360' ? styles.active_nav : undefined}`}>
				{router?.asPath !== '/vetpro-360' ? (
					<Link href='/vetpro-360'>
						<a className={styles.mega_menu_link}>
							<span>VetPro360</span>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--white)' width={12} height={12}>
								<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
							</svg>
						</a>
					</Link>
				) : (
					<a className={styles.mega_menu_link}>
						<span> VetPro360</span>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='3' stroke='var(--white)' width={12} height={12}>
							<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
						</svg>
					</a>
				)}
				<ul className={`${styles.resouces_mega_menu} ${styles.mega_menu} transition`}>
					<li className={router?.asPath === '/clinics' ? styles.active_nav : undefined}>
						{router?.asPath !== '/clinics' ? (
							<Link href='/clinics'>
								<a>Clinics</a>
							</Link>
						) : (
							<a> Clinics </a>
						)}
					</li>

					<li>
						<a href={`${process.env.NEXT_PUBLIC_APP_ENV == 'dev' ? 'https://dev-hiring.vetpro360.com' : 'https://hiring.vetpro360.com'}/login`} target='_blank' rel='noopener noreferrer'>
							Employer Login
						</a>
					</li>
					<li className={router?.asPath === '/vetpro-360-about' ? styles.active_nav : undefined}>
						{router?.asPath !== '/vetpro-360-about' ? (
							<Link href='/vetpro-360-about'>
								<a>About VetPro360</a>
							</Link>
						) : (
							<a> About VetPro360 </a>
						)}
					</li>
					<li className={router?.asPath === '/vetpro-360-faqs' ? styles.active_nav : undefined}>
						{router?.asPath !== '/vetpro-360-faqs' ? (
							<Link href='/vetpro-360-faqs'>
								<a>VetPro360 FAQs</a>
							</Link>
						) : (
							<a> VetPro360 FAQs </a>
						)}
					</li>
					<li className={router?.asPath === '/vetpro-360-pricing' ? styles.active_nav : undefined}>
						{router?.asPath !== '/vetpro-360-pricing' ? (
							<Link href='/vetpro-360-pricing'>
								<a>VetPro360 Pricing</a>
							</Link>
						) : (
							<a>VetPro360 Pricing </a>
						)}
					</li>
					<li className={router?.asPath === '/vetpro-360-terms' ? styles.active_nav : undefined}>
						{router?.asPath !== '/vetpro-360-terms' ? (
							<Link href='/vetpro-360-terms'>
								<a>Terms of use</a>
							</Link>
						) : (
							<a> Terms of use </a>
						)}
					</li>
				</ul>
			</li>

			<li>
				{/* notification icon */}
				{session?.user?.id &&
					// session?.user?.user_type === 'applicant' &&
					status !== 'loading' &&
					(router?.asPath !== `/dashboard/wishlist` ? (
						<Link href={`/dashboard/wishlist`}>
							<a className={`${styles.whishlist_icon_wrapper} ${styles.icon_wrapper}`}>
								<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--white)'>
									<path strokeLinecap='round' strokeLinejoin='round' d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z' />
								</svg>

								{wishListItemsLength !== undefined && wishListItemsLength !== null && <div className={`whishlist_qty ${styles.badge} lite-dark-primary-bg white-color`}>{wishListItemsLength > 99 ? 99 + '+' : wishListItemsLength}</div>}
							</a>
						</Link>
					) : (
						<a className={`${styles.whishlist_icon_wrapper} ${styles.icon_wrapper}`}>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--white)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z' />
							</svg>
							{wishListItemsLength !== undefined && wishListItemsLength !== null && <div className={`whishlist_qty ${styles.badge} lite-dark-primary-bg white-color`}>{wishListItemsLength > 99 ? 99 + '+' : wishListItemsLength}</div>}
						</a>
					))}
			</li>

			{/* notification icon */}
			{session?.user?.id && (
				<li>
					{' '}
					<div className={`notification-wrapper ${styles.noti_main_wrapper}`}>
						<NotificationIcons session={session} notificationData={notificationData} showNotifications={showNotifications} setnotificationData={setnotificationData} setshowNotifications={setshowNotifications} />
					</div>
				</li>
			)}

			{/* <li className={styles.underline_links}>
				<Link href='/jobs'>
					<a> Jobs </a>
				</Link>
			</li> */}
		</ul>
	)
}

export default SmallbarNavigation
