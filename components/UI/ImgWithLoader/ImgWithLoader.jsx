import Image from 'next/image'
import React, { useState } from 'react'
import { DarkLoader, LiteLoader } from '../../Loader/Loader'
import styles from './ImgWithLoader.module.css'

const ImgWithLoader = ({ src, alt, loaderColor, loaderType, bg, className = '', ...props }) => {
	const [loading, setloading] = useState(true)
	return (
		<div className={`${styles.img_wrapper}  ${className}`}>
			{loading && (loaderColor === 'white' ? <LiteLoader className='img-loader' loaderType={loaderType} /> : <DarkLoader className='img-loader' loaderType={loaderType} />)}
			<div className={`${bg === 'bg' && styles.bg} transition`} style={{ opacity: loading ? '0' : '1' }}>
				<Image {...props} onLoadingComplete={() => setloading(false)} src={src} alt={alt} />
			</div>
		</div>
	)
}

export default ImgWithLoader
