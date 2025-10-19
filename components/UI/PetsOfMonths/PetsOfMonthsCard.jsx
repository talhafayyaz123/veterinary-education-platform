import React from 'react'
import styles from './PetsOfMonthsCard.module.css'
import { imgApiUrl } from '../../../utils/config'
import Link from 'next/link'
import noImg from '/public/imgs/no-img.webp'
import ImgWithLoader from '../ImgWithLoader/ImgWithLoader'

const PetsOfMonthsCard = ({ data }) => {
	const { pet_name, pet_age, city, slug, images } = data

	const findImg = images.find((img) => img?.type === 'image')

	const date = new Date(data?.created_at) // 2009-11-10
	const petMonth = date.toLocaleString('default', { month: 'short' })
	const petYear = date.getFullYear()

	return (
		<Link href={`/pets-of-month/${slug}`}>
			<a className={`${styles.pet_card} transition white-bg radius`}>
				<div className={styles.wrapper}>
					<ImgWithLoader key={data.id} className={styles.img_wrapper} layout='fill' src={findImg?.pet_image !== null ? `${imgApiUrl?.pets?.img}/${findImg?.pet_image}` : noImg} alt={data?.pet_name} />
				</div>

				<div className={styles.petDetail}>
					<div className='gray-color'>{pet_name}</div>
					<div className='gray-color'>{pet_age}</div>
					<div className='gray-color'>{city}</div>
				</div>

				<div className={`secondary-color ${styles.pet_month}`}>
					Pet Of The Month for {petMonth}, {petYear}
				</div>
			</a>
		</Link>
	)
}

export default PetsOfMonthsCard
