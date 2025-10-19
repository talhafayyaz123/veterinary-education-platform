import React from 'react'
import { imgApiUrl } from '../../../utils/config'
import ImgWithLoader from '../../UI/ImgWithLoader/ImgWithLoader'
import styles from './AssociationCard.module.css'
import noImg from '/public/imgs/no-img.webp'

const AssociationCard = ({ data }) => {
	const { image, name, city, address_line_1, zip, description, phone_number, fax_number, url } = data

	return (
		<div className={`${styles.association_card} transition white-bg secondary-border radius`}>
			<ImgWithLoader className={styles.img_wrapper} width={200} height={200} src={image !== null ? `${imgApiUrl.associations}/${image}` : noImg} alt={name} />

			<div className={styles.info}>
				<h5>{name}</h5>
				<div className={styles.wrapper}>
					<span className='semibold-text'>City: </span>
					{city}
				</div>
				<address className={styles.wrapper}>
					<span className='semibold-text'>Address: </span>
					{address_line_1} {city} {zip}
				</address>
				<div className={styles.wrapper}>
					<p>
						<span className='semibold-text'>Description: </span>
						{description}
					</p>
				</div>
				<div className={styles.inner_wrapper}>
					<div className={styles.wrapper}>
						<span className='semibold-text'>Phone Number: </span> {phone_number}
					</div>
					<div className={styles.wrapper}>
						<span className='semibold-text'>UAN: </span> {phone_number}
					</div>
					{fax_number !== null && (
						<div className={styles.wrapper}>
							<span className='semibold-text'>FAX: </span> {fax_number}
						</div>
					)}
				</div>
				<a className={styles.btn_wrapper} href={url} target='_blank' rel='noreferrer'>
					<span className='secondary-color'>Learn More</span>
					<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='var(--secondary)' className='transition'>
						<path strokeLinecap='round' strokeLinejoin='round' d='M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75' />
					</svg>
				</a>
			</div>
		</div>
	)
}

export default AssociationCard
