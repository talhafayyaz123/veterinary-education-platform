import React, { useRef, useState } from 'react'
import styles from './VideoModal.module.css'
import { LiteLoader } from '../../Loader/Loader'
import { imgApiUrl } from '../../../utils/config'

const VideoModal = ({ videoData, modal }) => {
	const [loading, setloading] = useState(true)
	const { video_type, pet_image, width, height } = videoData
	const videoRef = useRef(null)

	return video_type === 'youtube' ? (
		<>
			{loading && <LiteLoader className={styles.iframe_loader} />}
			<div className={styles.iframe_wrapper} style={{ paddingTop: `${(height / width) * 100}%` }}>
				<iframe onLoad={() => setloading(false)} className={styles.iframe} src={modal ? `https://www.youtube.com/embed/${name}?autoplay=1` : ''} title={name} />
			</div>
		</>
	) : video_type === 'vimeo' ? (
		<>
			{loading && <LiteLoader className={styles.iframe_loader} />}
			<div className={styles.iframe_wrapper} style={{ paddingTop: `${(height / width) * 100}%` }}>
				<iframe onLoad={() => setloading(false)} className={styles.iframe} src={modal ? `https://player.vimeo.com/video/${name}?autoplay=1` : ''} title={name} />
			</div>
		</>
	) : (
		<video ref={videoRef} className={styles.video} controls autoPlay muted>
			<source src={modal ? `${imgApiUrl.pets.vid}/${pet_image}` : ''} />
		</video>
	)
}

export default VideoModal
