import React from 'react'
import styles from './JobDetail.module.css'
import Image from 'next/image'
import { vetProImgApiUrl } from '../../../../utils/config'
import Link from 'next/link'
import imgplaceholder from '../../../../public/imgs/no-job-img.png'

const JobDetail = ({ job_detail, session, setjobModal, setjobModalData, jobAppliedIds, pageType }) => {
	const perksArray = job_detail?.job_preference?.perks?.split(',')
	const SpeciesArray = job_detail?.job_species?.split(',')
	const practice_management_Array = job_detail?.job_practice_management_software?.split(',')
	const preferred_practice_exp_array = job_detail?.job_practices?.split(',')
	const preferred_skills_array = job_detail?.job_vet_skills?.split(',')
	// const experience_practice_Array = job_detail?.required_experience_title?.split(',')
	const practice_environment_array = job_detail?.job_practice_environment?.split(',')
	const health_benefits_array = job_detail?.healthcare_benefits?.split(',')
	const financial_benefits = job_detail?.financial_benefits?.split(',')
	// const timeOff_Flexibilities = job_detail?.time_off_and_flexibility?.split(',')
	const professional_Development_Benefits = job_detail?.professional_development?.split(',')
	const wellness_And_Additional_Perks = job_detail?.wellness_and_additional_perks?.split(',')
	const workplace_Perks = job_detail?.workplace_perks?.split(',')

	const convertTo12HourFormat = (time24) => {
		if (!time24) return ''
		const [hour, minute] = time24.split(':')
		const hourNum = parseInt(hour, 10)
		const ampm = hourNum >= 12 ? 'PM' : 'AM'
		const hour12 = hourNum % 12 || 12
		return `${hour12}:${minute} ${ampm}`
	}

	return (
		<>
			<div className={styles.job_detail_wrapper}>
				<div className={styles.img_container}>
					<div className={styles.detailImage}>
						<Image src={job_detail?.image !== null ? `${vetProImgApiUrl.jobs.img}/${job_detail?.image}` : imgplaceholder} className={styles.img} layout='fill' alt={job_detail?.title} />
					</div>
					<div className={styles.job_detail_text}>
						<div className={styles.heading_wrapper}>
							<h4 className={`${styles.headingtxt} semibold-text`}>{job_detail?.title}</h4>

							{pageType !== 'applied' &&
								(session?.id ? (
									jobAppliedIds?.includes(job_detail?.id) ? (
										<button disabled className='gray-bg sml-btn gray-border gray-color'>
											Applied
										</button>
									) : job_detail?.next_step === 'profile-complete' ? (
										<button className='primary-btn white-color sml-btn' onClick={() => (setjobModalData(job_detail), setjobModal(true))}>
											Apply
										</button>
									) : (
										<Link href={`/${job_detail?.next_step}`}>
											<a>
												<button className='primary-btn white-color sml-btn'>Apply</button>
											</a>
										</Link>
									)
								) : (
									<Link href='/auth/signin'>
										<a>
											<button className={`gradient-btn sml-btn ${styles.apply_btn}`}>Sign in to Apply</button>
										</a>
									</Link>
								))}
						</div>
						<h5 className={styles.job_detail_clr_h}>{job_detail?.vendor?.name}</h5>
						<div className={styles.address}>
							<svg width={24} height={24} viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
								<g clipPath='url(#clip0_522_4074)'>
									<path
										d='M16.9489 2.05C15.6279 0.728 13.8699 0 11.9999 0C10.1299 0 8.37293 0.728 7.04993 2.05C4.32093 4.779 4.32093 9.22 7.05793 11.957L9.55294 14.397C10.2279 15.057 11.1139 15.387 11.9999 15.387C12.8859 15.387 13.7719 15.057 14.4469 14.397L16.9489 11.949C18.2709 10.627 18.9999 8.869 18.9999 6.999C18.9999 5.129 18.2709 3.373 16.9489 2.05ZM11.9999 9.99C10.3429 9.99 8.99994 8.647 8.99994 6.99C8.99994 5.333 10.3429 3.99 11.9999 3.99C13.6569 3.99 14.9999 5.333 14.9999 6.99C14.9999 8.647 13.6569 9.99 11.9999 9.99ZM7.43293 15.121L7.31093 16H0.627935L1.08693 13.324C1.33293 11.889 2.31694 10.747 3.61093 10.258C4.05994 11.414 4.75093 12.477 5.65993 13.387L7.43293 15.121ZM0.284935 18H7.03193L6.19793 24H3.99993C2.82193 24 1.70893 23.484 0.947935 22.585C0.185935 21.686 -0.139065 20.504 0.0549348 19.342L0.284935 18ZM15.1469 18L15.9819 24H8.21694L9.05093 18H15.1469ZM23.3719 16H16.8869L16.7409 14.951L18.3629 13.364C19.2619 12.465 19.9469 11.41 20.3929 10.26C21.6849 10.75 22.6669 11.89 22.9129 13.324L23.3719 16ZM23.0519 22.586C22.2899 23.484 21.1779 24 19.9999 24H17.9999L17.1649 18H23.7149L23.9439 19.338C24.1379 20.505 23.8139 21.687 23.0519 22.586Z'
										fill='#FC5A5A'
									/>
								</g>
								<defs>
									<clipPath id='clip0_522_4074'>
										<rect width={24} height={24} fill='white' />
									</clipPath>
								</defs>
							</svg>

							<h5>{job_detail?.location}</h5>
						</div>
						<h5 className='black-color'>Job Details</h5>
						<div className={styles.jobdetail_des}>
							{/* <div className={styles.jobdetail_des_left}> */}

							{job_detail?.position && (
								<p>
									<span className='semibold-text black-color'>Position Type:</span> {job_detail?.position}
								</p>
							)}

							{job_detail?.weekly_working_hours && (
								<p>
									<span className='semibold-text black-color'>Hours per Week:</span> {job_detail?.weekly_working_hours}{' '}
								</p>
							)}

							{(job_detail?.asap || job_detail?.application_end_time) && (
								<p>
									<span className='semibold-text black-color'>Hiring:</span> {job_detail?.asap === true ? 'ASAP' : job_detail?.application_end_time}
								</p>
							)}

							{job_detail?.job_shifs && (
								<p>
									<span className='semibold-text black-color'>Shift{job_detail?.job_shifs?.includes(',') ? 's' : ''}:</span> {job_detail?.job_shifs}
								</p>
							)}

							{job_detail?.salary && (
								<p>
									<span className='semibold-text black-color'>Pay Rate:</span> {`$${job_detail?.salary} per hour`}
								</p>
							)}

							{job_detail?.shift_start_time && (
								<p>
									<span className='semibold-text black-color'>Shift Starts:</span> {convertTo12HourFormat(job_detail?.shift_start_time)}
								</p>
							)}

							{job_detail?.type && (
								<p>
									<span className='semibold-text black-color'>Job Type:</span> {job_detail?.type}
								</p>
							)}

							{job_detail?.shift_start_time && (
								<p>
									<span className='semibold-text black-color'>Shift Ends:</span> {convertTo12HourFormat(job_detail?.shift_end_time)}
								</p>
							)}

							{job_detail?.job_duration && job_detail?.job_duration_type && (
								<p>
									<span className='semibold-text black-color'>Job Duration:</span> {`${job_detail?.job_duration} ${job_detail?.job_duration_type}`}{' '}
								</p>
							)}

							{job_detail?.required_experience_title && (
								<p>
									<span className='semibold-text black-color'>Experience Required:</span> {job_detail?.required_experience_title}{' '}
								</p>
							)}

							{pageType === 'applied' && (
								<>
									{job_detail?.applied_time && (
										<p>
											<span className='semibold-text black-color'>Applied Date:</span> {job_detail?.applied_time}
											{/* {jobdata?.applied_time?.slice(0, 8)} 
							{jobdata?.applied_time?.slice(-8)} */}
										</p>
									)}

									{job_detail?.respond && (
										<p>
											<span className='semibold-text black-color'>Apply Status:</span> <button className='sml-btn gradient-btn'>{job_detail?.respond}</button>
										</p>
									)}
								</>
							)}
							{/* </div> */}
							{/* <div> */}

							{/* {job_detail?.job_preference?.patients_per_shift && (
									<p>
										{job_detail?.job_preference?.patients_per_shift} Appointment{job_detail?.job_preference?.patients_per_shift?.length > 1 ? 's' : ''} per day
									</p>
								)} */}
							{/* </div> */}
						</div>
					</div>
				</div>

				{/* overview section */}
				<div className={styles.overview_container}>
					<div className={styles.overview_left}>
						<p className='dynamic-data' dangerouslySetInnerHTML={{ __html: job_detail?.description }} />
					</div>
					<div>
						{(job_detail?.healthcare_benefits || job_detail?.financial_benefits || job_detail?.time_off_and_flexibility || job_detail?.professional_development || job_detail?.wellness_and_additional_perks || job_detail?.workplace_perks) && (
							<div className={styles.overview_right}>
								{health_benefits_array && (
									<div>
										<h5 className={styles.heading_clr}>Healthcare Benefits:</h5>
										<div className={styles.spec_box_listing}>
											{health_benefits_array?.map((item, index) => (
												// <span key={index}>{item}</span>
												<ul key={index}>
													<li>{item}</li>
												</ul>
											))}
										</div>
									</div>
								)}
								{financial_benefits && (
									<div style={{ marginTop: '1rem' }}>
										<h5 className={styles.heading_clr}>Financial Benefits:</h5>
										<div className={styles.spec_box_listing}>
											{financial_benefits?.map((item, index) => (
												// <span key={index}>{item}</span>
												<ul key={index}>
													<li>{item}</li>
												</ul>
											))}
										</div>
									</div>
								)}
								{/* {timeOff_Flexibilities && (
									<div style={{ marginTop: '1rem' }}>
										<h5 className={styles.heading_clr}>Time off & Flexibilities:</h5>
										<div className={styles.spec_box_listing}>
											{timeOff_Flexibilities?.map((item, index) => (
												// <span key={index}>{item}</span>
												<ul key={index}>
													<li>{item}</li>
												</ul>
											))}
										</div>
									</div>
								)} */}
								{professional_Development_Benefits && (
									<div style={{ marginTop: '1rem' }}>
										<h5 className={styles.heading_clr}>Professional Development:</h5>
										<div className={styles.spec_box_listing}>
											{professional_Development_Benefits?.map((item, index) => (
												// <span key={index}>{item}</span>
												<ul key={index}>
													<li>{item}</li>
												</ul>
											))}
										</div>
									</div>
								)}
								{wellness_And_Additional_Perks && (
									<div style={{ marginTop: '1rem' }}>
										<h5 className={styles.heading_clr}>Wellness And Additional Perks:</h5>
										<div className={styles.spec_box_listing}>
											{wellness_And_Additional_Perks?.map((item, index) => (
												// <span key={index}>{item}</span>
												<ul key={index}>
													<li>{item}</li>
												</ul>
											))}
										</div>
									</div>
								)}
								{workplace_Perks && (
									<div style={{ marginTop: '1rem' }}>
										<h5 className={styles.heading_clr}>Workplace Perks:</h5>
										<div className={styles.spec_box_listing}>
											{workplace_Perks?.map((item, index) => (
												// <span key={index}>{item}</span>
												<ul key={index}>
													<li>{item}</li>
												</ul>
											))}
										</div>
									</div>
								)}
							</div>
						)}

						{(job_detail?.job_preference?.perks || job_detail?.job_species || job_detail?.job_practice_management_software || job_detail?.job_practices || job_detail?.job_vet_skills || job_detail?.job_practice_environment) && (
							<div className={styles.overview_right} style={{ marginTop: '1rem' }}>
								{perksArray && (
									<div className={styles.overview_spec}>
										<p>Benefits:</p>
										<div className={styles.spec_box}>
											{perksArray
												?.filter((item) => item.trim() !== '')
												?.map((item, index) => (
													<span key={index}>{item}</span>
												))}
										</div>
									</div>
								)}
								{preferred_practice_exp_array && (
									<div className={styles.overview_spec}>
										<p>Practice Type:</p>
										<div className={styles.spec_box}>
											{preferred_practice_exp_array
												?.filter((item) => item.trim() !== '')
												?.map((item, index) => (
													<span key={index}>{item}</span>
												))}
										</div>
									</div>
								)}
								{SpeciesArray && (
									<div className={styles.overview_spec}>
										<p>Species:</p>
										<div className={styles.spec_box}>
											{SpeciesArray?.filter((item) => item.trim() !== '')?.map((item, index) => (
												<span key={index}>{item}</span>
											))}
										</div>
									</div>
								)}
								{practice_management_Array && (
									<div className={styles.overview_spec}>
										<p>Practice Management Software:</p>
										<div className={styles.spec_box}>
											{practice_management_Array
												?.filter((item) => item.trim() !== '')
												?.map((item, index) => (
													<span key={index}>{item}</span>
												))}
										</div>
									</div>
								)}
								{/* {experience_practice_Array && (
									<div className={styles.overview_spec}>
										<p>Preferred Practice Experience:</p>
										<div className={styles.spec_box}>
											{experience_practice_Array
												?.filter((item) => item.trim() !== '')
												?.map((item, index) => (
													<span key={index}>{item}</span>
												))}
										</div>
									</div>
								)} */}

								{practice_environment_array && (
									<div className={styles.overview_spec}>
										<p>Preferred Practice Environment :</p>
										<div className={styles.spec_box}>
											{practice_environment_array
												?.filter((item) => item.trim() !== '')
												?.map((item, index) => (
													<span key={index}>{item}</span>
												))}
										</div>
									</div>
								)}

								{job_detail?.required_experience_num > 0 && job_detail?.required_experience_duration !== null && (
									<div className={styles.overview_spec}>
										<p>Experience Required:</p>
										<div className={styles.spec_box}>
											<span>
												{job_detail?.required_experience_num} {job_detail?.required_experience_duration}
											</span>
										</div>
									</div>
								)}
								{preferred_skills_array && (
									<div className={styles.overview_spec}>
										<p>Preferred Skills:</p>
										<div className={styles.spec_box}>
											{preferred_skills_array
												?.filter((item) => item.trim() !== '')
												?.map((item, index) => (
													<span key={index}>{item}</span>
												))}
										</div>
									</div>
								)}
							</div>
						)}

						{/* <div className={styles.overview_spec}>
							<p>preferred practice experience:</p>
							<div className={styles.spec_box}>
								<span>Fear Free</span>
								<span>MS</span>
								<span>DVM/MVD</span>
								<span>MBA</span>
							</div>
						</div> */}
					</div>
				</div>
			</div>
		</>
	)
}

export default JobDetail
