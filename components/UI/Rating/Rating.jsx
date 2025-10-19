import React from 'react'
import starsrating from '../../../utils/starsrating'
import styles from './Rating.module.css'

const Rating = ({ data, type }) => {
	return (
		data !== null &&
		data !== undefined && (
			<div className={styles.stars_wrapper}>
				{starsrating.slice(0, data).map((star, index) => {
					return (
						<div key={index} className={`${styles.star_wrapper} ${type !== 'card' && styles.big_stars_wrapper}`}>
							{star.star}
						</div>
					)
				})}
			</div>
		)
	)
}

export default Rating
