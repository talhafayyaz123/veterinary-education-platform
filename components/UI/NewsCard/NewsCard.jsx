import Link from 'next/link'
import React from 'react'
import styles from './NewsCard.module.css'
import { imgApiUrl } from '../../../utils/config'
import ImgWithLoader from '../ImgWithLoader/ImgWithLoader'
import noImg from '/public/imgs/news-blog-no-img.jpg'

const NewsCard = ({ data }) => {
	const { image_thumbnail, name, slug, publish_date } = data

	return (
		<div className={`${styles.news_card} lite-dark-primary-bg radius`}>
			<Link href={`/news/${slug}`}>
				<a className={`${styles.img_outer_wrapper} `}>
					<p className={`${styles.title}`}>{name}</p>
					<ImgWithLoader className={`${styles.img_wrapper} transition`} layout='fill' src={image_thumbnail !== null ? `${imgApiUrl.news}/${image_thumbnail}` : noImg} alt={name} />
				</a>
			</Link>
			<div className={styles.news_info}>
				<div>{publish_date}</div>
				<Link href={`/news/${slug}`}>
					<a>
						<button className='sml-btn'>
							Read More
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke='var(--white)' className='w-6 h-6'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75' />
							</svg>
						</button>
					</a>
				</Link>
			</div>
		</div>
	)
}

export default NewsCard
