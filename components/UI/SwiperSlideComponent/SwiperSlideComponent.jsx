import React from 'react'
import { Swiper } from 'swiper/react'
import 'swiper/css'

const SwiperSlideComponent = ({ className = '', onRealIndexChange, slidesPerView, pagination, spaceBetween, speed, autoplay, breakpoints, grabCursor, freeMode, modules, navigation, children, ref, onTouchStart, onTouchMove, onTouchEnd, onTransitionEnd }) => {
	return (
		<Swiper
			ref={ref}
			onRealIndexChange={onRealIndexChange}
			slidesPerView={slidesPerView}
			spaceBetween={spaceBetween}
			pagination={pagination}
			speed={speed}
			grabCursor={grabCursor}
			autoplay={autoplay}
			freeMode={freeMode}
			breakpoints={breakpoints}
			navigation={navigation}
			modules={modules}
			onTouchStart={onTouchStart}
			onTouchMove={onTouchMove}
			onTouchEnd={onTouchEnd}
			onTransitionEnd={onTransitionEnd}
			className={`mySwiper ${className}`}
		>
			{children}
		</Swiper>
	)
}

export default SwiperSlideComponent
