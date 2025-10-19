import React, { useEffect, useState } from 'react'
import styles from './JobModal.module.css'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { DarkLoader, LiteLoader } from '../../Loader/Loader'
import { unlockScroll } from '../../../utils/scrollLock'
import Message from '../../UI/Message/Message'
import { vetProBaseApiUrl } from '../../../utils/config'

const JobModal = ({ setjobModal, jobModalData, loginUser, setjobAppliedIds }) => {
	const [btndisabled, setbtndisabled] = useState(false)
	const [loading, setloading] = useState(false)

	const [submitmsg, setsubmitmsg] = useState('')
	const [formsubmit, setformsubmit] = useState(false)
	const [formSuccess, setformSuccess] = useState(false)

	const {
		register,
		setValue,
		setError,
		formState: { errors },
		handleSubmit,
		reset
	} = useForm()

	const onSubmit = async (data) => {
		setbtndisabled(true)
		setloading(true)
		let formData = new FormData()

		formData.append('vendor_job_id', jobModalData?.job_preference?.vendor_job_id)
		formData.append('customer_id', loginUser?.id)
		jobModalData?.predefined_questions_list?.length > 0 &&
			jobModalData?.predefined_questions_list?.map((quest, i) => {
				const { id } = quest
				formData.append(`predef_question_id[${id}]`, id)
				formData.append(`predef_answer[${id}]`, data?.[`predef_question${i}`])
			})
		jobModalData?.application_questions?.length > 0 &&
			jobModalData?.application_questions?.map((quest, i) => {
				const { id } = quest
				formData.append(`question_id[${id}]`, id)
				formData.append(`answer[${id}]`, data?.[`question${i}`])
			})
		const res = await axios.post(`${vetProBaseApiUrl}/apply/job`, formData)
		setloading(false)
		setbtndisabled(false)
		setsubmitmsg(res?.data?.message)
		setformsubmit(true)
		setformSuccess(res?.data?.success)
		if (res?.data?.success) {
			reset()
			setjobAppliedIds((prev) => [...prev, jobModalData?.job_preference?.vendor_job_id])

			unlockScroll()
			setTimeout(() => {
				setformsubmit(false)
				setjobModal(false)
			}, 5000)
		}
	}

	useEffect(() => {
		jobModalData?.application_questions?.length === 0 && jobModalData?.predefined_questions_list?.length === 0 && handleSubmit(onSubmit)()
		// console.log
	}, [])

	console.log('jobModalData from job modal', jobModalData)

	return (
		<>
			<div className={`${styles.modal_container} `}>
				<div className={`${styles.modal_wrapper} ${jobModalData?.application_questions?.length === 0 && jobModalData?.predefined_questions_list?.length === 0 ? styles.no_quest : undefined}`}>
					{jobModalData?.next_step === 'profile-complete' &&
						(jobModalData?.application_questions?.length > 0 || jobModalData?.predefined_questions_list?.length > 0 ? (
							<>
								<h4 className={`${styles.title} primary-color`}>Fill The Application Form</h4>
								<p className='gray-color' style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
									Fill the form with your correct information.
								</p>
								<form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
									{/* pre-defined questions */}
									{jobModalData?.predefined_questions_list?.length > 0 &&
										jobModalData?.predefined_questions_list?.map((quest, i) => {
											const { name } = quest

											return (
												<div key={name} className={styles.wrapper}>
													<div className={styles.inner_wrapper}>
														<label className='black-color' htmlFor={`predef_question${i}`}>
															{name} <span className='red-color'>*</span>
														</label>

														{errors?.[`predef_question${i}`] && (
															<div className={styles.error_msg} role='alert'>
																required
															</div>
														)}
													</div>

													<input
														className={`${styles.input} ${errors?.[`predef_question${i}`] ? 'input-error' : undefined}`}
														{...register(`predef_question${i}`, {
															required: true,
															pattern: {
																value: /.*\S.*/,
																message: 'enter something'
															},
															onChange: (e) => setValue(`predef_question${i}`, e.target.value)
														})}
														aria-invalid={errors?.[`predef_question${i}`] ? 'true' : 'false'}
														type='text'
														placeholder='Enter your answer'
														name={`predef_question${i}`}
													/>
												</div>
											)
										})}

									{/* questions */}
									{jobModalData?.application_questions?.length > 0 &&
										jobModalData?.application_questions?.map((quest, i) => {
											const { question } = quest

											return (
												<div key={question} className={styles.wrapper}>
													<div className={styles.inner_wrapper}>
														<label className='black-color' htmlFor={`question${i}`}>
															{question} <span className='red-color'>*</span>
														</label>

														{errors?.[`question${i}`] && (
															<div className={styles.error_msg} role='alert'>
																required
															</div>
														)}
													</div>

													<input
														className={`${styles.input} ${errors?.[`question${i}`] ? 'input-error' : undefined}`}
														{...register(`question${i}`, {
															required: true,
															pattern: {
																value: /.*\S.*/,
																message: 'enter something'
															},
															onChange: (e) => setValue(`question${i}`, e.target.value)
														})}
														aria-invalid={errors?.[`question${i}`] ? 'true' : 'false'}
														type='text'
														placeholder='Enter your answer'
														name={`question${i}`}
													/>
												</div>
											)
										})}

									{formsubmit && <Message resMsg={submitmsg} formSuccess={formSuccess} />}
									{/* {!jobAppliedStatus && ( */}
									<div className={`${styles.inner_wrapper} ${styles.address}`}>
										<button type='button' className={`${styles.btn} ${styles.cancel_btn} white-color transition`} onClick={() => (setjobModal(false), unlockScroll())}>
											Cancel
										</button>

										<button disabled={btndisabled} type='submit' className={`${styles.btn} primary-btn white-color`}>
											Submit
											{loading && <LiteLoader className={styles.submit_loader} />}
										</button>
									</div>
									{/* )} */}
								</form>
							</>
						) : loading ? (
							<DarkLoader />
						) : (
							formsubmit && <Message className={styles.msg} resMsg={submitmsg} formSuccess={formSuccess} />
						))}
				</div>
			</div>
		</>
	)
}

export default JobModal
