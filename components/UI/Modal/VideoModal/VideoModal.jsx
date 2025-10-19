import React from 'react'
import styles from './VideoModal.module.css'
import { DarkLoader } from '../../../Loader/Loader'
import { imgApiUrl } from '../../../../utils/config'

const VideoModal = ({ video_type, name, loading, setloading }) => {
	return video_type === 'youtube' ? (
		<>
			{loading && <DarkLoader className={styles.iframe_loader} />}
			<iframe onLoad={() => setloading(false)} className={styles.iframe} src={`https://www.youtube.com/embed/${name}`} title={name} />
		</>
	) : video_type === 'vimeo' ? (
		<>
			{loading && <DarkLoader className={styles.iframe_loader} />}
			<iframe onLoad={() => setloading(false)} className={styles.iframe} src={`https://player.vimeo.com/video/${name}`} title={name} />
		</>
	) : (
		<video className={styles.video} controls autoPlay>
			<source src={`${imgApiUrl.products.video}/${name}`} />
		</video>
	)
}

export default VideoModal
