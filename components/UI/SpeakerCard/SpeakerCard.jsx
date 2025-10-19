import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import styles from './SpeakerCard.module.css'
import { useRouter } from 'next/router'
import ImgWithLoader from '../../UI/ImgWithLoader/ImgWithLoader'
import { imgApiUrl } from '../../../utils/config'

const SpeakerCard = ({ data }) => {
	const { first_name, last_name, practice_role, institute, slug, profile } = data
	const router = useRouter()

	return router.pathname !== '/mobile' ? (
		<Link href={`/speakers/${slug}`}>
			<a className={`${styles.speaker_card} transition`}>
				<div className={`${styles.img_wrapper} transition`}>
					<ImgWithLoader loaderType='sml' lazyBoundary='400px' width={150} height={150} src={`${imgApiUrl.speakers.img}/${profile}`} alt={`${first_name} ${last_name}`} />
				</div>
				<div className={styles.name}>{`${first_name} ${last_name}`}</div>
				<div className={styles.edu_wrapper}>
					{practice_role && <div className={styles.role}>{practice_role}</div>}
					{institute && <div className={styles.institute}>{institute}</div>}
				</div>
			</a>
		</Link>
	) : (
		<div className={`${styles.speaker_card} transition`}>
			<div className={`${styles.img_wrapper} transition`}>
				<ImgWithLoader loaderType='sml' lazyBoundary='400px' width={150} height={150} src={`${imgApiUrl.speakers.img}/${profile}`} alt={`${first_name} ${last_name}`} />
			</div>
			<div className={styles.name}>{`${first_name} ${last_name}`}</div>
			<div className={styles.edu_wrapper}>
				{practice_role && <div className={styles.role}>{practice_role}</div>}
				{institute && <div className={styles.institute}>{institute}</div>}
			</div>
		</div>
	)
}

export default SpeakerCard
