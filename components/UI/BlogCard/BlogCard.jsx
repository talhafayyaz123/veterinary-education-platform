import Link from 'next/link'
import React from 'react'
import { imgApiUrl } from '../../../utils/config'
import ImgWithLoader from '../ImgWithLoader/ImgWithLoader'
import styles from './BlogCard.module.css'
import noImg from '/public/imgs/news-blog-no-img.jpg'

const BlogCard = ({ data, pageType }) => {
	const { name, slug, short_content, image_thumbnail, publish_date } = data

	return (
		<Link href={`/blogs/${slug}`}>
			<a className={`${styles.blog_card} shadow radius ${pageType === 'blogs' && styles.card_p}`}>
				<ImgWithLoader className={`${styles.img_wrapper} radius`} layout='fill' src={image_thumbnail !== null ? `${imgApiUrl.blog}/${image_thumbnail}` : noImg} alt={name} />
				<div className={styles.blog_info}>
					<h5 className='secondary-color'>{name}</h5>
					{pageType === 'blogs' && (
						<>
							<p className='gray-color'>{short_content.substring(0, 200)} ...</p>
							<div className={styles.read_date}>
								<button className='sml-btn secondary-border secondary-color'>
									Read More{' '}
									<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='currentColor' className='w-6 h-6'>
										<path strokeLinecap='round' strokeLinejoin='round' d='M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75' />
									</svg>
								</button>
								<div className={`${styles.date} gray-color radius`}>{publish_date}</div>
							</div>
						</>
					)}
				</div>
			</a>
		</Link>
	)
}

export default BlogCard
