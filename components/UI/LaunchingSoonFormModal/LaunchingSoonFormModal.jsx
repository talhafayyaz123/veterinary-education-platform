import React, { useEffect, useState } from 'react'
import styles from './LaunchingSoonFormModal.module.css'
import { Controller, useForm } from 'react-hook-form'
import { DarkLoader, LiteLoader } from '../../Loader/Loader'
import axios from 'axios'
import { baseApiUrl } from '../../../utils/config'
import Message from '../Message/Message'
import leftwaveimg from '/public/landing-page/shape/left-wave.webp'
import rightwaveimg from '/public/landing-page/shape/right-wave.png'
import Image from 'next/image'
import { unlockScroll } from '../../../utils/scrollLock'
import PhoneInput from 'react-phone-input-2'
import { Autocomplete, useLoadScript } from '@react-google-maps/api'

const LaunchingSoonFormModal = ({ platformDisplayName, platformName, setModal }) => {
	const [loading, setloading] = useState(false)
	const [btndisabled, setbtndisabled] = useState(false)
	const [formsubmit, setformsubmit] = useState(false)
	const [formSuccess, setformSuccess] = useState(false)
	const [resMsg, setresMsg] = useState('')
	// const [allcountries, setallcountries] = useState([])
	// const [stateList, setstateList] = useState([])

	const scriptOptions = {
		googleMapsApiKey: 'AIzaSyC-r86tO9gWZxzRiELiw3DQYa2D3_o1CVk',
		libraries: ['places']
	}

	const [showTooltip, setshowTooltip] = useState(false)
	const { isLoaded, loadError } = useLoadScript(scriptOptions)
	const [placesData, setplacesData] = useState({})
	const [autocomplete, setAutocomplete] = useState(null)

	const [userPhoneError, setuserPhoneError] = useState('')
	const [userPhone, setuserPhone] = useState('')

	const {
		register,
		formState: { errors },
		handleSubmit,
		getValues,
		// watch,
		reset,
		control,
		setValue,
		setError,
		clearErrors
	} = useForm({
		defaultValues: {
			country: null,
			state: null
		}
	})

	// const country = watch('country')

	// const getAllCountries = async () => {
	// 	const res = await axios.get(`${baseApiUrl}/countries`)
	// 	setallcountries(res?.data?.allCountries)
	// }

	// useEffect(() => {
	// 	getAllCountries()
	// }, [])

	// const getallStates = async () => {
	// 	const res = await axios.get(`${baseApiUrl}/states/${country}`)

	// 	setstateList(res?.data?.allStates)
	// }

	// useEffect(() => {
	// 	getallStates()
	// }, [country])

	const onSubmit = async (data) => {
		const { first_name, last_name, email, phone, address, country, state, city, zip, practice_name } = data

		console.log('data', data)

		const formData = {
			first_name: first_name,
			last_name: last_name,
			email: email,
			phone: document.querySelector('.custom_number input')?.value,
			address: address,
			country_name: country,
			state_name: state,
			city: city,
			zip_code: zip,
			business_name: practice_name,
			page_type: platformName
		}

		setloading(true)
		setbtndisabled(true)
		const res = await axios.post(`${baseApiUrl}/vet-collaborations-info`, formData)

		if (res?.data?.success) {
			setloading(false)
			setbtndisabled(false)
			setformSuccess(true)
			setuserPhone('')
			reset()
		} else {
			setformSuccess(false)
		}
		setformsubmit(true)
		setresMsg(res?.data?.message)
		setTimeout(() => {
			setformsubmit(false)
			setModal(false)
			unlockScroll()
		}, 3000)
	}

	// const phoneFormatHanlder = (ev) => {
	// 	ev.target.value = ev.target.value.replace(/[^a-zA-Z0-9]/g, '')

	// 	var regex = /^([a-zA-Z0-9]{3})([a-zA-Z0-9]{3})([a-zA-Z0-9]{4})$/
	// 	if (regex.test(ev.target.value)) {
	// 		clearErrors('phone')

	// 		return (ev.target.value = ev.target.value.replace(regex, '($1) $2-$3'))
	// 	} else {
	// 		if (ev.target.value.length < 10) {
	// 			ev.preventDefault()
	// 			setError('phone', {
	// 				type: 'length',
	// 				message: 'Min 10 digit'
	// 			})
	// 		} else if (ev.target.value.length >= 10) {
	// 			return (ev.target.value = ev.target.value.substring(0, 10).replace(regex, '($1) $2-$3'))
	// 		} else return ev.target.value
	// 	}
	// }
	const phoneFormatHanlder = (ev, type) => {
		if (type === 'tel') {
			if (ev?.length < 11) {
				if (ev?.length > 1) {
					setuserPhoneError('Min 10 digits')
				} else {
					setuserPhoneError('required')
				}
			} else {
				setuserPhoneError('')
			}
		}
	}

	// address funcs
	const onKeypress = (e) => {
		// On enter pressed
		if (e.key === 'Enter') {
			e.preventDefault()
			return false
		}
	}

	const onLoad = (autocompleteObj) => {
		setAutocomplete(autocompleteObj)
	}

	const onPlaceChanged = async () => {
		setplacesData({})
		if (autocomplete) {
			const place = await autocomplete.getPlace()

			console.log('place', place)

			if (place?.address_components?.length > 0) {
				const timeZone = await fetch(`https://maps.googleapis.com/maps/api/timezone/json?key=AIzaSyC-r86tO9gWZxzRiELiw3DQYa2D3_o1CVk&location=${place?.geometry?.location.lat()},${place?.geometry?.location.lng()}&timestamp=${Math.round(new Date().getTime() / 1000)}`)
					.then((response) => response.json())
					.then((response) => {
						if (response.timeZoneId) {
							return response.timeZoneId
						} else {
							console.log('Select Proper Address')
						}
					})
					.catch((error) => {
						console.error('Error:', error)
					})

				const zip = place?.address_components?.filter((addr) => addr.types.includes('postal_code'))
				const country = place?.address_components?.filter((addr) => addr.types.includes('country'))
				const state = place?.address_components?.filter((addr) => addr.types.includes('administrative_area_level_1'))
				const city = place?.address_components?.filter((addr) => addr.types.includes('locality'))

				console.log(zip, country, state, city)

				if (zip?.length > 0) {
					setValue('zip', zip[0].long_name)
					clearErrors('zip')
				} else setValue('zip', '')

				if (country?.length > 0) {
					setValue('country', country[0].long_name)
					clearErrors('country')
				} else setValue('country', '')

				if (state?.length > 0) {
					setValue('state', state[0].long_name)
					clearErrors('state')
				} else setValue('state', '')

				if (city?.length > 0) {
					setValue('city', city[0].long_name)
					clearErrors('city')
				} else setValue('city', '')

				setplacesData({
					zip: zip?.length > 0 ? zip[0].long_name : '',
					country: country?.length > 0 ? country[0].long_name : '',
					state: state?.length > 0 ? state[0].long_name : '',
					city: city?.length > 0 ? city[0].long_name : '',
					lat: place?.geometry?.location.lat(),
					lng: place?.geometry?.location.lng(),
					timezone: timeZone
				})

				if (zip?.length > 0 && country?.length > 0 && state?.length > 0 && city?.length > 0) {
					clearErrors('address')
				}
			}
		}
	}

	return (
		<div className={styles.form_container}>
			<div className={`${styles.img_wrapper} ${styles.img_2} img-2`}>
				<Image src={rightwaveimg} alt='VatandTech' />
			</div>
			<div className={`${styles.img_wrapper} ${styles.img_1} img-1`}>
				<Image src={leftwaveimg} alt='VatandTech' />
			</div>
			<div className={styles.form_inner}>
				<div className={styles.note_wrapper}>
					<div>Hello, </div>
					<div className={styles.note}>
						<p className='gray-color'>
							<span>We are launching</span>
							<span className={`${styles.inner_note} primary-color`}>{`${platformDisplayName}`}</span>
							<span className='gray-color'>
								soon. Kindly fill out the form to get <span className={`${styles.inner_note} primary-color`}>notified</span> about the
							</span>
							<span className={`${styles.inner_note} primary-color`}>launch date.</span>
						</p>
					</div>
				</div>

				<form onSubmit={handleSubmit(onSubmit)} className={styles.form_wrapper}>
					{/* first & last name */}
					<div className={styles.wrapper}>
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='first_name'>
									First Name <span>*</span>
								</label>
								{errors.first_name?.type === 'required' && (
									<div className='error-msg' role='alert'>
										required
									</div>
								)}
								{errors.first_name?.message && (
									<div className='error-msg' role='alert'>
										{errors.first_name?.message}
									</div>
								)}
							</div>

							<input
								{...register('first_name', {
									required: true,
									minLength: { value: 2, message: 'Min 2 characters' },
									maxLength: { value: 20, message: 'Max 20 characters' },
									pattern: { value: /^[\s]*[A-Za-z]+[A-Za-z\s]*$/, message: 'Enter valid name' }
								})}
								aria-invalid={errors.first_name ? 'true' : 'false'}
								className={styles.input}
								type='text'
								minLength={2}
								maxLength={20}
								placeholder='First Name'
							/>
						</div>
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='last_name'>
									Last Name <span>*</span>
								</label>
								{errors.last_name?.type === 'required' && (
									<div className='error-msg' role='alert'>
										required
									</div>
								)}
								{errors.last_name?.message && (
									<div className='error-msg' role='alert'>
										{errors.last_name?.message}
									</div>
								)}
							</div>

							<input
								{...register('last_name', {
									required: true,
									minLength: { value: 2, message: 'Min 2 characters' },
									maxLength: { value: 20, message: 'Max 20 characters' },
									pattern: { value: /^[\s]*[A-Za-z]+[A-Za-z\s]*$/, message: 'Enter valid name' }
								})}
								aria-invalid={errors.last_name ? 'true' : 'false'}
								className={styles.input}
								type='text'
								minLength={2}
								maxLength={20}
								placeholder='Last Name'
							/>
						</div>
					</div>

					{/* email & tel */}
					<div className={styles.wrapper}>
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='email'>
									Email <span>*</span>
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

							<input {...register('email', { required: true, pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Enter valid email' } })} aria-invalid={errors.email ? 'true' : 'false'} className={styles.input} type='email' placeholder='Email' />
						</div>

						{/* <div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='phone'>
									Phone Number <span>*</span>
								</label>
								{errors.phone?.type === 'required' && (
									<div className='error-msg' role='alert'>
										required
									</div>
								)}
								{errors.phone?.message && (
									<div className='error-msg' role='alert'>
										{errors.phone?.message}
									</div>
								)}
							</div>

							<input
								autoComplete='new-password'
								{...register('phone', {
									required: true,
									minLength: { value: 10, message: 'Min 10 digit' },
									validate: (val) => val?.length === 10 || errors?.phone?.message,
									onChange: (e) => (setValue('phone', e.target.value), phoneFormatHanlder(e))
								})}
								placeholder='(201) 555-5555'
								onPaste={(e) => e.preventDefault()}
								aria-invalid={errors.phone ? 'true' : 'false'}
								className={styles.input}
								minLength={10}
								maxLength={10}
								type='text'
							/>
						</div> */}
						{/* country phone input */}
						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper}>
								<label className='black-color' htmlFor='tel'>
									Phone<span className='red-color'> *</span>
								</label>

								{userPhoneError === '' && errors?.tel?.message === '' && (
									<div className={styles.error_msg} role='alert'>
										required
									</div>
								)}

								{userPhoneError !== '' && (
									<div className={styles.error_msg} role='alert'>
										{userPhoneError}
									</div>
								)}
							</div>

							<Controller
								control={control}
								name='tel'
								rules={{
									validate: () => userPhone !== '' && userPhone !== null
								}}
								render={({ field: { onBlur } }) => (
									<PhoneInput
										enableSearch={true}
										style={{ marginTop: '1rem' }}
										className={`custom_number  ${errors.tel || userPhoneError === 'Min 10 digits' ? 'error_number' : undefined}`}
										searchPlaceholder={'Search country'}
										searchNotFound={'No country found...'}
										placeholder='+1(201) 555-5555'
										onPaste={(e) => e.preventDefault()}
										aria-invalid={errors.tel ? 'true' : 'false'}
										country={'us'}
										value={userPhone}
										onBlur={onBlur}
										onChange={(phone) => {
											setuserPhone(phone)
											phoneFormatHanlder(phone, 'tel')
											phone.length === 11 && clearErrors('tel')
										}}
									/>
								)}
							/>
						</div>
					</div>

					{/* practice name */}
					<div className={styles.fields_wrapper}>
						<div className={styles.inner_wrapper}>
							<label htmlFor='practice_name'>Practice name</label>

							{errors.practice_name?.message && (
								<div className='error-msg' role='alert'>
									{errors.practice_name?.message}
								</div>
							)}
						</div>

						<input
							{...register('practice_name', {
								minLength: { value: 2, message: 'Min 2 characters' },
								maxLength: { value: 50, message: 'Max 50 characters' },
								pattern: { value: /^[\s]*[A-Za-z]+[A-Za-z\s]*$/, message: 'Enter valid name' }
							})}
							className={styles.input}
							type='text'
							min={2}
							maxLength={50}
							placeholder='Enter practice name'
						/>
					</div>

					{/* address */}

					<div className={styles.fields_wrapper}>
						<div className={styles.inner_wrapper}>
							<label className='black-color' htmlFor='address'>
								Address
								{/* <span className='red-color'> *</span> */}
								{/* {user?.address !== undefined && ( */}
								{getValues('address')?.length > 0 && (
									<div className={styles.tooltip_wrapper} onMouseEnter={setshowTooltip} onMouseLeave={() => setshowTooltip(!showTooltip)}>
										<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)' className='w-6 h-6'>
											<path strokeLinecap='round' strokeLinejoin='round' d='m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z' />
										</svg>
										<div className={`${styles.tooltip} gray-border shadow transition ${showTooltip ? styles.show_tooltip : undefined}`}>{getValues('address')}</div>
									</div>
								)}
								{/* )} */}
							</label>
							{/* {errors.address && (
								<div className={styles.error_msg} role='alert'>
									required
								</div>
							)} */}
						</div>

						<Controller
							control={control}
							name='address'
							rules={{
								validate: () => placesData.length !== 0 && placesData?.zip !== '' && placesData?.country !== '' && placesData?.state !== '' && placesData?.city !== ''
							}}
							render={({ field: { onBlur } }) =>
								!isLoaded ? (
									<DarkLoader className={styles.input} />
								) : loadError ? (
									<div>{`Google Map script can't be loaded, please reload the page`}</div>
								) : (
									<Autocomplete fields={['']} onLoad={onLoad} onPlaceChanged={onPlaceChanged} onKeypress={onKeypress}>
										<input
											{...register('address', {
												// required: true,
												onChange: (e) => (setValue('address', e.target.value), e.target.value.length === 0 && (setplacesData({}), setValue('country', ''), setValue('state', ''), setValue('city', ''), setValue('zip', '')))
											})}
											aria-invalid={errors.address ? 'true' : 'false'}
											className={`${styles.input} ${errors.address ? 'input-error' : undefined} address-input`}
											type='text'
											placeholder='Address'
											// onFocus={() => setinputFocus(true)}
											// ref={addressInputRef}
										/>
									</Autocomplete>
								)
							}
						/>
					</div>

					{/* country */}
					<div className={styles.wrapper}>
						<div className={styles.fields_wrapper} tabIndex={-1}>
							<div className={styles.inner_wrapper}>
								<label htmlFor='country'>
									Country
									{/* <span className='red-color'> *</span> */}
								</label>
								{/* {errors.country && <div className={styles.error_msg}>required</div>} */}
							</div>
							<input
								readOnly
								{...register('country', {
									// required: true
								})}
								tabIndex={-1}
								aria-invalid={errors.country ? 'true' : 'false'}
								className={`${styles.input} ${errors.country ? 'input-error' : undefined}`}
								type='text'
								placeholder=''
							/>
						</div>

						<div className={styles.fields_wrapper} tabIndex={-1}>
							<div className={`${styles.inner_wrapper}`}>
								<label htmlFor='state'>
									State
									{/* <span className='red-color'> *</span> */}
								</label>
								{/* {errors.state && <div className={styles.error_msg}>required</div>} */}
							</div>

							<input
								readOnly
								{...register('state', {
									// required: true
								})}
								tabIndex={-1}
								aria-invalid={errors.state ? 'true' : 'false'}
								className={`${styles.input} ${errors.state ? 'input-error' : undefined}`}
								type='text'
								placeholder=''
							/>
						</div>
					</div>

					{/* state */}
					<div className={styles.wrapper}>
						<div className={styles.fields_wrapper} tabIndex={-1}>
							<div className={styles.inner_wrapper}>
								<label className='black-color' htmlFor='city'>
									City
									{/* <span className='red-color'>*</span> */}
								</label>
								{/* {errors.city?.type === 'required' && (
									<div className={styles.error_msg} role='alert'>
										required
									</div>
								)} */}
							</div>

							<input
								readOnly
								{...register('city', {
									// required: true
								})}
								tabIndex={-1}
								aria-invalid={errors.city ? 'true' : 'false'}
								className={`${styles.input} ${errors.city ? 'input-error' : undefined}`}
								type='text'
								placeholder=''
							/>
						</div>

						<div className={styles.fields_wrapper}>
							<div className={styles.inner_wrapper} tabIndex={-1}>
								<label className='black-color' htmlFor='zip'>
									Zip / Postal Code
									{/* <span className='red-color'>*</span> */}
								</label>
								{/* {errors.zip?.type === 'required' && (
									<div className={styles.error_msg} role='alert'>
										required
									</div>
								)} */}
								{errors.zip?.message && (
									<div className={styles.error_msg} role='alert'>
										{errors.zip?.message}
									</div>
								)}
							</div>

							<input
								readOnly
								{...register('zip', {
									// required: true
								})}
								tabIndex={-1}
								aria-invalid={errors.zip ? 'true' : 'false'}
								className={`${styles.input} ${errors.zip ? 'input-error' : undefined}`}
								type='text'
								placeholder=''
							/>
						</div>
					</div>

					{formsubmit && <Message resMsg={resMsg} formSuccess={formSuccess} />}

					<button disabled={btndisabled} type='submit' className={`${styles.btn} gradient-btn`}>
						Submit
						{loading && <LiteLoader className={styles.submit_loader} />}
					</button>
				</form>
			</div>
		</div>
	)
}

export default LaunchingSoonFormModal
