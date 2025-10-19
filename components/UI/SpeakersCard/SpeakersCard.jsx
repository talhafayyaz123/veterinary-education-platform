import React from 'react'
import styles from './SpeakersCard.module.css'
import { imgApiUrl } from '../../../utils/config'
import ImgWithLoader from '../ImgWithLoader/ImgWithLoader'
import Link from 'next/link'
import FacebookIcon from '/public/icons/facebook_icon.svg'
import TwitterIcon from '/public/icons/twittericon.svg'
import LinkedInIcon from '/public/icons/linkedinicon.svg'
import InstagramIcon from '/public/icons/instagramicon.svg'
import noImg from '/public/imgs/no-img.webp'

import Image from 'next/image'

const SpeakersCard = ({ data }) => {
	return (
		<div className={`${styles.speakers_card} transition white-bg radius`}>
			<Link href={`/speakers/${data.slug}`}>
				<a className={styles.sepaker_detail}>
					<ImgWithLoader className={`${styles.img_wrapper}`} layout='fill' src={data?.profile !== null ? `${imgApiUrl.speakers.img}/${data?.profile}` : noImg} alt={`${data?.first_name} ${data?.last_name}`} />

					<div className={styles.speakerDetail}>
						<h5>
							{data.first_name} {data.last_name}
						</h5>
						<p className='secondary-color semibold-text'>{data.credentials}</p>
						{data.institute !== 'null' && <p>{data.institute}</p>}
					</div>
				</a>
			</Link>
			<ul className={`${styles.social_links_wrapper}`}>
				{data.sm_facebook !== null && (
					<li>
						<a className='transition' href={data.sm_facebook} target='_blank' rel='noreferrer'>
							<Image src={FacebookIcon} alt={FacebookIcon} />
						</a>
					</li>
				)}

				{data.sm_twitter !== null && (
					<li>
						<a className='transition' href={data.sm_twitter} target='_blank' rel='noreferrer'>
							<Image src={TwitterIcon} alt={TwitterIcon} />
						</a>
					</li>
				)}

				{data.sm_linkedin && (
					<li>
						<a className='transition' href={data.sm_linkedin} target='_blank' rel='noreferrer'>
							<Image src={LinkedInIcon} alt={LinkedInIcon} />
						</a>
					</li>
				)}

				{data.sm_instagram && (
					<li>
						<a className='transition' href={data.sm_instagram} target='_blank' rel='noreferrer'>
							<Image src={InstagramIcon} alt={InstagramIcon} />
						</a>
					</li>
				)}
			</ul>
			<Link href={`/speakers/${data.slug}`}>
				<a className={styles.learn_more_button}>
					<button className='sml-btn secondary-btn white-color'>Learn more</button>
				</a>
			</Link>
		</div>
	)
}

export default SpeakersCard
