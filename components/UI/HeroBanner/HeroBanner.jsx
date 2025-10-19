import Image from 'next/image'
import React from 'react'
import Wave from '../Wave/Wave'
import styles from './HeroBanner.module.css'
import ImgWithLoader from '../../UI/ImgWithLoader/ImgWithLoader'
import Link from 'next/link'
import { useRouter } from 'next/router'

const HeroBanner = ({ className = '', smlImgsrc, smlTitle, title, info, info_2, src, pageType, btnText, btnLink, onClick, width, height, children, type, webinarType }) => {
	const router = useRouter()

	return (
		<section className={` lp-gradient ${className}`}>
			<Wave />
			<div className={`${styles.hero_banner} inner-sec-p`}>
				<div
					className={`${styles.header_wrapper} ${pageType === 'single_col' || pageType === 'vetProAboutUs' ? styles.single_col : undefined} ${pageType === 'vetProAboutUs' ? styles.vet_about : undefined} ${
						pageType === 'webinar-listing' ? styles.webinar_listing : undefined
					} sec-container white-color`}
				>
					<div className={styles.header_content}>
						{smlImgsrc && (
							<div className={styles.sml_img}>
								<Image priority src={smlImgsrc} alt='title' />
							</div>
						)}
						{smlTitle && (pageType === 'webinar-listing' ? <h1 className={styles.h1}>{smlTitle}</h1> : <h5 className={styles.h5}>{smlTitle}</h5>)}
						{title && (pageType === 'webinar-listing' ? <h2 className={styles.webinar_title}>{title}</h2> : <h1>{title}</h1>)}
						{info && <p className={type === 'edu-pro' ? styles.info : undefined}>{info}</p>}
						{info_2 && <p>{info_2}</p>}

						{children && children}
						{btnText &&
							(btnLink ? (
								<Link href={btnLink}>
									<button className={`${styles.btn} ${webinarType === 'past' ? 'white-color' : 'black-color'}  ${webinarType === 'past' ? styles.past_webinar : undefined} `}>{btnText}</button>
								</Link>
							) : (
								<button className={`${styles.btn} black-color`} onClick={onClick}>
									{btnText}
								</button>
							))}
					</div>

					{src && (
						<div className={`${styles.img_wrapper} ${pageType === 'webinar-listing' ? styles.speaker_img_wrapper : undefined}`}>
							<ImgWithLoader priority width={width ? width : 581} height={height ? height : 378} src={src} alt={title} />
						</div>
					)}
				</div>
			</div>
			{router?.asPath === '/pets-of-month' && (
				<div className='sec-container'>
					<div className={`${styles.create_wrapper} full-radius white-color transition`}>
						<Link href='/pets-of-month/share-pet-details'>
							<a className='full-radius'>
								<div>Share Your Pet Details</div>
							</a>
						</Link>
					</div>
				</div>
			)}
		</section>
	)
}

export default HeroBanner
