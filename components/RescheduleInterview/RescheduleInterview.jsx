import React, { useState } from 'react'
import styles from './RescheduleInterview.module.css'
import { Controller, useForm } from 'react-hook-form'
import Message from '../UI/Message/Message'
import { LiteLoader } from '../Loader/Loader'
import axios from 'axios'
import { vetProBaseApiUrl } from '../../utils/config'
import CustomSelectInput from '../UI/CustomSelectInput/CustomSelectInput'

const RescheduleInterview = ({ setModal, interview_id }) => {
	const speakTo = [
		{
			id: 'reschedule',
			name: 'Reschedule Interview'
		},
		{
			id: 'decline',
			name: 'Declined Interview'
		}
	]
	const [formSubmit, setformSubmit] = useState(false)
	const [resMsg, setresMsg] = useState('')
	const [formSuccess, setformSuccess] = useState(false)
	const [loading, setloading] = useState(false)
	const [interviewOptions, setInterviewOptions] = useState(speakTo)
	const [selectedInterviewLabel, setSelectedInterviewLabel] = useState('Select Interview Type')
	const [showInterviewMenu, setShowInterviewMenu] = useState(false)
	const [selectedInterviewType, setselectedInterviewType] = useState(null)

	const {
		register,
		setValue,
		formState: { errors },
		handleSubmit,
		control,
		reset,
		clearErrors
	} = useForm()

	const convertTo12HourFormat = (time24) => {
		if (!time24) return ''
		const [hourStr, minute] = time24.split(':')
		let hour = parseInt(hourStr)
		const ampm = hour >= 12 ? 'PM' : 'AM'
		hour = hour % 12 || 12
		return `${hour}:${minute} ${ampm}`
	}

	const onSubmit = async (data) => {
		setformSubmit(false)
		setloading(true)

		const startTime12 = convertTo12HourFormat(data?.start_time)
		const endTime12 = convertTo12HourFormat(data?.end_time)
		const formData = {
			id: interview_id,
			type: selectedInterviewType,
			reason: data?.reason,
			booking_date: data?.booking_date ? data?.booking_date : null,
			time_serial: startTime12 && endTime12 ? `${startTime12} - ${endTime12}` : null,
			additional_notes: data?.message ? data?.message : null
		}

		const res = await axios.post(`${vetProBaseApiUrl}/decline-or-reschedule-interview`, formData)

		setloading(false)
		setformSubmit(true)
		setresMsg(res?.data?.message)
		setformSuccess(res?.data?.success)

		if (res?.data?.success) {
			reset()
			setselectedInterviewType(null)
			setSelectedInterviewLabel('Select Interview Type')
			setShowInterviewMenu(false)

			setTimeout(() => {
				setModal(false)
				setresMsg('')
				setformSubmit(false)
			}, 5000)
		}
	}

	return (
		<div className={` ${styles.form_container}`}>
			<>
				<h4 className={`${styles.title} primary-color`}>Enter your Details Below For Reschudule Interview</h4>
				<form className={`${styles.form_wrapper}`} onSubmit={handleSubmit(onSubmit)}>
					{/* webinar list */}
					<div className={styles.fields_wrapper}>
						<div className={`${styles.inner_wrapper} ${styles.costum_lable}`}>
							<label className='black-color' htmlFor='webinars'>
								Interview Rescheduled / Declined<span className='red-color'> *</span>
							</label>
							{errors.webinars && <div className='error-msg'>required</div>}
						</div>

						<Controller
							control={control}
							name='webinars'
							rules={{
								validate: () => selectedInterviewType !== null && selectedInterviewType !== ''
							}}
							render={({ field: { onBlur } }) => (
								<CustomSelectInput
									index={0}
									error={errors.webinars}
									data={interviewOptions}
									defaultOption={selectedInterviewLabel}
									name='interview'
									type='interview'
									showSelectMenu={showInterviewMenu}
									setshowSelectMenu={setShowInterviewMenu}
									onBlur={onBlur}
									onClick={(e) => {
										setselectedInterviewType(e.target.value), setSelectedInterviewLabel(e.target.title), setShowInterviewMenu(false), clearErrors('webinars')
									}}
								/>
							)}
						/>
					</div>
					{selectedInterviewType === 'reschedule' && (
						<div className={styles.wrapper}>
							{/* start time */}
							<div className={styles.fields_wrapper}>
								<div className={styles.inner_wrapper}>
									<label htmlFor='start_time' className='black-color'>
										Suggested Start Time
										{/* <span className='red-color'> *</span> */}
									</label>
									{errors.start_time?.type === 'required' && (
										<div className='error-msg' role='alert'>
											required
										</div>
									)}
								</div>

								<input type='time' {...register('start_time', { required: false })} aria-invalid={errors.start_time ? 'true' : 'false'} className={`${styles.input} ${errors.start_time ? 'input-error' : undefined}`} />
							</div>

							{/* end time */}
							<div className={styles.fields_wrapper}>
								<div className={styles.inner_wrapper}>
									<label htmlFor='end_time' className='black-color'>
										Suggested End Time
										{/* <span className='red-color'> *</span> */}
									</label>
									{errors.end_time?.type === 'required' && (
										<div className='error-msg' role='alert'>
											required
										</div>
									)}
								</div>

								<input type='time' {...register('end_time', { required: false })} aria-invalid={errors.end_time ? 'true' : 'false'} className={`${styles.input} ${errors.end_time ? 'input-error' : undefined}`} />
							</div>
						</div>
					)}

					{/* Select Date */}

					{selectedInterviewType === 'reschedule' && (
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='booking_date' className='black-color'>
									Select Date<span className='red-color'> *</span>
								</label>
								{errors.booking_date && (
									<div className='error-msg' role='alert'>
										{errors.booking_date.message}
									</div>
								)}
							</div>

							<input
								type='date'
								min={new Date().toISOString().split('T')[0]}
								{...register('booking_date', {
									required: { value: true, message: 'Date is required' }
								})}
								className={`${styles.input} ${errors.booking_date ? 'input-error' : ''}`}
							/>
						</div>
					)}

					<div className={styles.fields_wrapper}>
						<div className={styles.inner_wrapper}>
							<label htmlFor='reason'>
								Reason for {selectedInterviewType === 'reschedule' ? 'rescheduling' : 'declining'} interview
								<span className='red-color'>*</span>
							</label>
							{errors.reason?.type === 'required' && (
								<div className={`error-msg ${styles.msg_error_msg}`} role='alert'>
									required
								</div>
							)}
							{errors.reason?.reason && (
								<div className='error-msg' role='alert'>
									{errors.reason?.reason}
								</div>
							)}
						</div>

						<textarea
							{...register('reason', {
								required: true,
								minLength: { value: 2, reason: 'Min 2 characters' },
								pattern: { value: /.*\S.*/, reason: 'Enter something' }
							})}
							aria-invalid={errors.message ? 'true' : 'false'}
							className={`${styles.textarea} ${errors.reason ? 'input-error' : undefined} transition`}
							min={2}
							placeholder='Reason...'
						/>
					</div>

					{selectedInterviewType === 'reschedule' && (
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='message'>
									Additional Notes (optional)
									{/* <span className='red-color'>*</span> */}
								</label>
								{errors.message?.type === 'required' && (
									<div className={`error-msg ${styles.msg_error_msg}`} role='alert'>
										required
									</div>
								)}
								{errors.message?.message && (
									<div className='error-msg' role='alert'>
										{errors.message?.message}
									</div>
								)}
							</div>

							<textarea
								{...register('message', {
									required: false,
									minLength: { value: 2, message: 'Min 2 characters' },
									pattern: { value: /.*\S.*/, message: 'Enter something' }
								})}
								aria-invalid={errors.message ? 'true' : 'false'}
								className={`${styles.textarea} ${errors.message ? 'input-error' : undefined} transition`}
								min={2}
								placeholder='Additional Notes'
							/>
						</div>
					)}
					{formSubmit && <Message resMsg={resMsg} formSuccess={formSuccess} />}

					<button type='submit' className={`gradient-btn`}>
						Submit
						{loading && <LiteLoader className={styles.submit_loader} />}
					</button>
				</form>
			</>
		</div>
	)
}

export default RescheduleInterview
