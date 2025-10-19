import React, { useEffect, useState } from 'react'
import styles from './RequestCertificate.module.css'
import { Controller, useForm } from 'react-hook-form'
import { baseApiUrl } from '../../../utils/config'
import axios from 'axios'
import CustomSelectInput from '../../UI/CustomSelectInput/CustomSelectInput'
import CustomCheckbox from '../../UI/CustomCheckbox/CustomCheckbox'
import { useSession } from 'next-auth/react'
import Message from '../../UI/Message/Message'
import { LiteLoader } from '../../Loader/Loader'

const RequestCertificate = ({ setModal }) => {
	const [selectedWebinar, setselectedWebinar] = useState('Select Webinar')

	const [showSelectedWebinarMenu, setshowSelectedWebinarMenu] = useState(false)
	const [selectedWebinarOption, setselectedWebinarOption] = useState(null)
	const [webinarList, setWebinarsList] = useState([])
	const { data: session } = useSession()
	const [webinarSession, setwebinarSession] = useState('live')
	const [formSubmit, setformSubmit] = useState(false)
	const [resMsg, setresMsg] = useState('')
	const [formSuccess, setformSuccess] = useState(false)
	const [loading, setloading] = useState(false)

	const {
		register,
		setValue,
		formState: { errors },
		handleSubmit,

		reset,
		control,
		clearErrors
	} = useForm()

	const onSubmit = async (data) => {
		setformSubmit(false)
		setloading(true)
		const formData = {
			webinar_id: selectedWebinarOption,
			customer_id: session?.user?.id ? session?.user?.id : null,
			watch_type: webinarSession,
			email: data?.email ? data?.email : null,
			name: data?.name ? data?.name : null,
			message: data?.message
		}

		try {
			const res = await axios.post(`${baseApiUrl}/request-my-certificate`, formData)

			setloading(false)
			setformSubmit(true)
			setresMsg(res?.data?.message)
			setformSuccess(res?.data?.success ? true : false)

			if (res?.data?.success) {
				reset()
				setselectedWebinarOption(null)
				setselectedWebinar('Select Webinar')
				setTimeout(() => {
					setModal(false)
					setresMsg('')
					setformSubmit(false)
				}, 5000)
			}
		} catch (error) {
			console.error('Error submitting form:', error)
			setformSubmit(true)
			setformSuccess(false)
			setresMsg(error)
			setloading(false)
		}
	}

	const fetchWebinars = async () => {
		try {
			const res = await axios.get(`${baseApiUrl}/webinars-list`)
			setWebinarsList(res?.data?.webinars)
		} catch (error) {
			console.error('Error fetching webinar list:', error)
		}
	}

	useEffect(() => {
		fetchWebinars()
	}, [])

	return (
		<div className={`speaker-form ${styles.form_container}`}>
			<h4 className={`${styles.title} primary-color`}>Enter your Details Below For Certificate</h4>
			<form className={`${styles.form_wrapper}`} onSubmit={handleSubmit(onSubmit)}>
				{!session?.user?.id && (
					<div className={styles.wrapper}>
						{/* name */}
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='name' className='black-color'>
									Name<span className='red-color'> *</span>
								</label>
								{errors.name?.type === 'required' && (
									<div className='error-msg' role='alert'>
										required
									</div>
								)}
								{errors.name?.message && (
									<div className='error-msg' role='alert'>
										{errors.name?.message}
									</div>
								)}
							</div>

							<input
								autoComplete='new-password'
								{...register('name', {
									required: true,
									minLength: { value: 2, message: 'Min 2 characters' },
									maxLength: { value: 20, message: 'Max 20 characters' },
									pattern: {
										value: /^[\s]*[A-Za-z]+[A-Za-z\s]*$/,
										message: 'Enter valid name'
									},
									onChange: (e) => setValue('name', e.target.value)
								})}
								aria-invalid={errors.name ? 'true' : 'false'}
								className={`${styles.input} ${errors.name ? 'input-error' : undefined}`}
								type='text'
								placeholder='Name'
								minLength={2}
								maxLength={20}
							/>
						</div>
						{/* email */}
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='email' className='black-color'>
									Email <span className='red-color'>*</span>
								</label>
								{errors.email?.type === 'required' && (
									<div className='error-msg' role='alert'>
										required
									</div>
								)}

								{errors.email?.message && (
									<div className='error-msg' role='alert'>
										{errors.email?.message}
									</div>
								)}
							</div>

							<input
								autoComplete='new-password'
								{...register('email', {
									required: true,
									pattern: {
										value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
										message: 'Enter valid email'
									},
									onChange: (e) => setValue('email', e.target.value)
								})}
								aria-invalid={errors.email ? 'true' : 'false'}
								className={`${styles.input} ${errors.email ? 'input-error' : undefined}`}
								type='email'
								placeholder='Email'
							/>
						</div>
					</div>
				)}

				{/* webinar list */}
				<div className={styles.fields_wrapper}>
					<div className={`${styles.inner_wrapper} ${styles.costum_lable}`}>
						<label className='black-color' htmlFor='webinars'>
							Webinars<span className='red-color'> *</span>
						</label>
						{errors.webinars && <div className='error-msg'>required</div>}
					</div>

					<Controller
						control={control}
						name='webinars'
						rules={{
							validate: () => selectedWebinarOption !== null && selectedWebinarOption !== ''
						}}
						render={({ field: { onBlur } }) => (
							<CustomSelectInput
								index={0}
								error={errors.webinars}
								data={webinarList}
								defaultOption={selectedWebinar}
								name='webinars'
								type='webinar'
								placeholder='Search webinars'
								showSelectMenu={showSelectedWebinarMenu}
								setshowSelectMenu={setshowSelectedWebinarMenu}
								onBlur={onBlur}
								onClick={(e) => {
									setselectedWebinarOption(e.target.value), setselectedWebinar(e.target.title), setshowSelectedWebinarMenu(false), clearErrors('webinars')
								}}
							/>
						)}
					/>
				</div>

				{/* watch platform */}
				<div className={`${styles.fields_wrapper} ${styles.rating_wrapper}`}>
					<div className={`${styles.inner_wrapper}`}>
						<label htmlFor='race_approved'>
							How did you access the Webinar?<span className='red-color'>*</span>
						</label>
					</div>

					<div className={styles.checkbox_wrapper}>
						<CustomCheckbox className={styles.checkbox} defaultChecked={true} type='radio' labeltitle='Live at Zoom' name='race-approved' onChange={() => setwebinarSession('live')} />

						<CustomCheckbox className={styles.checkbox} defaultChecked={false} type='radio' labeltitle='Recorded on VetandTech' name='race-approved' onChange={() => setwebinarSession('recorded')} />
					</div>
				</div>

				<div className={styles.fields_wrapper}>
					<div className={styles.inner_wrapper}>
						<label htmlFor='message'>
							Your Message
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
						placeholder='Message'
					/>
				</div>
				{formSubmit && <Message resMsg={resMsg} formSuccess={formSuccess} />}

				<button type='submit' className={`gradient-btn`}>
					Submit
					{loading && <LiteLoader className={styles.submit_loader} />}
				</button>
			</form>
		</div>
	)
}

export default RequestCertificate
