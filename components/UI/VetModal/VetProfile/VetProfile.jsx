import React from 'react'
import styles from './VetProfile.module.css'
import { vetProImgApiUrl } from '../../../../utils/config'
// import JobCard from '../../JobCard/JobCard'
// import { Swiper, SwiperSlide } from 'swiper/react'
// import 'swiper/css'
// import 'swiper/css/scrollbar'
// import { Scrollbar } from 'swiper'
import ImgWithLoader from '../../../UI/ImgWithLoader/ImgWithLoader'
import imgplaceholder from '../../../../public/imgs/no-job-img.png'

const VetProfile = ({ company_detail, related_jobs, setModal, setModalData }) => {
	return (
		<>
			<div className={styles.job_detail_wrapper}>
				<div className={styles.img_container}>
					<div style={{ display: 'flex', height: '100%', width: '100%', position: 'relative' }}>
						<ImgWithLoader className={styles.detailImage} src={company_detail?.header_image !== null ? `${vetProImgApiUrl.jobs.header_img}/${company_detail?.header_image}` : imgplaceholder} width={500} height={300} alt={company_detail?.name} />
					</div>
					<div className={styles.job_detail_text}>
						<div className={styles.heading_wrapper}>
							<div className={styles.heading_text}>
								<h3 className={styles.headingtxt}>{company_detail?.name}</h3>
								{/* <span className={styles.share_btn}>
									<svg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'>
										<g clip-path='url(#clip0_524_4121)'>
											<path
												d='M11.3333 12.6666C11.3333 14.5066 9.84 16 8 16H3.33333C1.49333 16 0 14.5066 0 12.6666V7.99996C0 6.15996 1.49333 4.66663 3.33333 4.66663H4C4.36667 4.66663 4.66667 4.96663 4.66667 5.3333C4.66667 5.69996 4.36667 5.99996 4 5.99996H3.33333C2.23333 5.99996 1.33333 6.89996 1.33333 7.99996V12.6666C1.33333 13.7666 2.23333 14.6666 3.33333 14.6666H8C9.1 14.6666 10 13.7666 10 12.6666C10 12.3 10.3 12 10.6667 12C11.0333 12 11.3333 12.3 11.3333 12.6666ZM15.42 3.92663L11.8133 0.199965C11.56 -0.0667013 11.1333 -0.0733679 10.8733 0.186632C10.6133 0.446632 10.6 0.866632 10.86 1.12663L14.2867 4.65996H8.66667C6.82667 4.65996 5.33333 6.1533 5.33333 7.9933V11.3266C5.33333 11.6933 5.63333 11.9933 6 11.9933C6.36667 11.9933 6.66667 11.6933 6.66667 11.3266V7.9933C6.66667 6.8933 7.56667 5.9933 8.66667 5.9933H14.28L10.8533 9.52663C10.6 9.7933 10.6 10.2133 10.8667 10.4666C10.9933 10.5933 11.1667 10.6533 11.3333 10.6533C11.5 10.6533 11.68 10.5866 11.8133 10.4533L15.4133 6.73996C16.1933 5.95996 16.1933 4.6933 15.42 3.91996V3.92663Z'
												fill='#BC6EE3'
											/>
										</g>
										<defs>
											<clipPath id='clip0_524_4121'>
												<rect width='16' height='16' fill='white' />
											</clipPath>
										</defs>
									</svg>

									<span>Share</span>
								</span> */}
							</div>
						</div>

						{/* <h5 style={{ marginTop: '0.5rem' }}>Practice Preview</h5> */}
						<div className={styles.preview_text}>
							{/* <p>{company_detail?.sp_details} </p> */}
							<div
								className='gray-color'
								dangerouslySetInnerHTML={{
									__html: company_detail?.sp_details
								}}
							/>
						</div>
					</div>
				</div>

				{/* {related_jobs && related_jobs.length > 0 && (
					<> */}
				{/* jobs */}
				{/* <div className={styles.jobs_cards_section}>
							<h5>Jobs-</h5>
							<p>{company_detail?.name}</p>
							<hr className={styles.jobs_cards_hr} />
						</div>

						<Swiper
							slidesPerView={1}
							spaceBetween={30}
							scrollbar={{
								hide: true
							}}
							breakpoints={{
								1200: {
									slidesPerView: 3,
									slidesPerGroup: 1
								},
								992: {
									slidesPerView: 3,
									slidesPerGroup: 1
								},
								576: {
									slidesPerView: 2,
									slidesPerGroup: 1
								}
							}}
							modules={[Scrollbar]}
							className='mySwiperScrollbar'
						>
							{related_jobs?.map((jobdata, index) => (
								<SwiperSlide key={index}>
									<JobCard jobdata={jobdata} setModal={setModal} setModalData={setModalData} />
								</SwiperSlide>
							))}
						</Swiper>
					</>
				)} */}
			</div>
		</>
	)
}

export default VetProfile
