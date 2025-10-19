import React from 'react'
import styles from './EducationCard.module.css'
const EducationCard = ({ data }) => {
	return (
		<div className={`${styles.education_card} transition white-bg secondary-border radius`}>
			<h5 className={styles.wrapper}>
				{data?.type?.name} - {data?.institute?.name}
			</h5>

			<div className={styles.wrapper}>
				<span>State: </span>
				<span>{data?.institute?.state?.name}</span>
			</div>

			<div className={styles.wrapper}>
				<span>Address: </span>
				<span>
					{data?.institute?.address_line_1} {data?.institute?.city} {data?.institute?.zip}
				</span>
			</div>

			<div className={styles.wrapper}>
				<span>Program Director: </span>
				<span>{data?.director?.name}</span>
			</div>

			<div className={styles.wrapper}>
				<span>Discipline Code: </span>
				<span>{data?.discipline_code}</span>
			</div>

			<div className={styles.wrapper}>
				<span>Accreditation Status: </span>
				<span>{data?.accreditation_status?.name}</span>
			</div>

			<div className={styles.wrapper}>
				<span>Last Accreditation Visit: </span>
				<span>{data?.last_accreditation_visit}</span>
			</div>

			<div className={styles.wrapper}>
				<span>Next Accreditation Visit: </span>
				<span>{data?.next_accreditation_visit}</span>
			</div>
			<a className={styles.btn_wrapper} href={data?.institute?.url} target='_blank' rel='noreferrer'>
				<span className='secondary-color'>Learn More</span>
				<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={2} stroke='var(--secondary)' className='transition'>
					<path strokeLinecap='round' strokeLinejoin='round' d='M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75' />
				</svg>
			</a>
		</div>
	)
}

export default EducationCard
