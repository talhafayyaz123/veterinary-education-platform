import React, { useEffect, useRef } from 'react'
import styles from './Modal.module.css'
import { unlockScroll } from '../../../utils/scrollLock'

const Modal = ({ modal, setModal, children, modalType, className, videoModalRef, setvideoSrc, setcheckingUserData, setmodalAlertType, modalAlertType }) => {
	const wrapperRef = useRef(null)

	// if (modalType !== 'webinar-quiz') {
	// 	if (typeof window !== 'undefined') {
	// 		document.body.addEventListener('mousedown', (e) => {
	// 			e.stopPropagation()
	// 			if (modal) {
	// 				if (!modalWrapperRef?.current?.contains(e.target) && !videoModalRef?.current.contains(e.target)) {
	// 					setmodal(false)
	// 					unlockScroll()
	// 				}
	// 			} else return
	// 		})
	// 		document.body.addEventListener('keydown', (e) => {
	// 			if (modal) {
	// 				if (e.key === 'Escape') {
	// 					if (!modalWrapperRef?.current?.contains(e.target) && !videoModalRef?.current.contains(e.target)) {
	// 						setmodal(false)
	// 						unlockScroll()
	// 					}
	// 				} else return
	// 			}
	// 		})
	// 	}
	// }

	const modalCloseHandler = () => {
		const modalWrapper = document.querySelector('.modal-inner')
		modalWrapper.classList.remove('show-modal-wrapper')

		setTimeout(() => {
			setModal(false)
			unlockScroll()
			;(modalType === 'webinar-register' || modalType === 'webinar-form') && setcheckingUserData(true)
			modalType === 'video-iframe' && setvideoSrc(null)
			modalAlertType === 'delete-account' && setmodalAlertType(null)
		}, 300)
	}

	useEffect(() => {
		setTimeout(() => {
			wrapperRef?.current.scrollTo(0, 0)
		}, 100)
	}, [])

	return (
		<div className={`${styles.modal_container} modal-bg transition ${modal ? 'show-bd' : 'hide-bd'}`}>
			<div className={`${styles.modal_wrapper} modal-inner ${modal ? 'show-modal-wrapper' : undefined} ${modalType !== 'video-iframe' && modalType !== 'video' ? 'white-bg' : styles.video_modal} transition radius ${className} `}>
				{/* modal close btn */}
				{modalType !== 'webinar-quiz' && (
					<div
						className={`${styles.modal_cls_wrapper} ${modalType === 'video-iframe' ? styles.iframe_close : undefined} ${modalType === 'video-iframe' ? 'white-bg' : 'black-bg'} full-radius transition`}
						onClick={() => {
							modalCloseHandler()
						}}
					>
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth='1.5' stroke={modalType === 'video-iframe' ? '#000' : '#fff'} className='w-4 h-4'>
							<path strokeLinecap='round' strokeLinejoin='round' d='M4.5 19.5l15-15m-15 0l15 15' />
						</svg>
					</div>
				)}
				{modalType !== 'video-iframe' && modalType !== 'video' && modalType !== 'webinar-register' && modalType !== 'job-apply' && (
					<div className={`${styles.gradient} ${modalType === 'quiz' ? styles.secondary_gradient : undefined} ${modalType === 'interview_form' ? styles.survey_modal : undefined}  radius`} />
				)}
				<div ref={wrapperRef} className={`${styles.modal_inner_wrapper} ${modalType === 'video-iframe' && styles.iframe_container}`}>
					{children}
				</div>
			</div>
		</div>
	)
}

export default Modal
