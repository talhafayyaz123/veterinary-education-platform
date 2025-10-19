import React, { useRef } from 'react'
import styles from './SearchSelectInput.module.css'
import CustomCheckbox from '../CustomCheckbox/CustomCheckbox'
import { DarkLoader } from '../../Loader/Loader'

const SearchSelectInput = ({ registerName, errorsName, clearErrors, mainDataArray, setmainDataArray, suggestedDataArray, menuArray, showMenu, setshowMenu, fieldType, onLocationChange, dataLoading, certificates, fillAllFields, setfillAllFields, type }) => {
	const listContainerRef = useRef(null)

	const dataChangeHandler = (id, remove) => {
		if (mainDataArray?.includes(id?.toString()) || remove) {
			const newData = mainDataArray?.filter((dataId) => dataId !== id?.toString())
			setmainDataArray(newData)
		} else {
			if (mainDataArray?.length + 1 == 5 && fieldType === 'locations') {
				setshowMenu(false)
			}
			setmainDataArray((prev) => [...prev, id?.toString()])
		}

		fillAllFields && fieldType == 'locations' && setfillAllFields(false)
	}

	// close menus on click outside
	if (typeof window !== 'undefined') {
		document.body.addEventListener('mouseup', (e) => {
			e.stopPropagation()

			if (showMenu) {
				if (!listContainerRef?.current?.contains(e.target)) {
					setshowMenu(false)
				}
			}
		})
	}

	return (
		<div ref={listContainerRef}>
			{fieldType === 'locations' || fieldType === 'webinar'
				? mainDataArray?.length > 0 && (
						<div className={styles.sugs_btns_wrapper}>
							{mainDataArray?.map((data, i) => {
								const item = certificates?.find((menuItem) => menuItem.id?.toString() === data)

								return (
									<button type='button' key={i} className='primary-btn white-color rotate-svg sml-btn' onClick={() => dataChangeHandler(data, 'remove')}>
										{item?.name ? item?.name : data}

										<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke='var(--primary)' className='size-6'>
											<path strokeLinecap='round' strokeLinejoin='round' d='M6 18 18 6M6 6l12 12' />
										</svg>
									</button>
								)
							})}
						</div>
				  )
				: mainDataArray?.length > 0 && (
						<div className={styles.sugs_btns_wrapper}>
							{menuArray?.map((data, i) => {
								const { id, name } = data
								return (
									mainDataArray?.includes(id?.toString()) && (
										<button type='button' key={i} className='primary-btn white-color rotate-svg sml-btn' onClick={() => dataChangeHandler(id, 'remove')}>
											{name}
											<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke='var(--primary)' className='size-6'>
												<path strokeLinecap='round' strokeLinejoin='round' d='M6 18 18 6M6 6l12 12' />
											</svg>
										</button>
									)
								)
							})}
						</div>
				  )}

			<div className={styles.list_container}>
				<div className={`${styles.specialization} ${errorsName ? styles.location_error : undefined}`}>
					<input
						style={{ backgroundColor: 'var(--white) !important' }}
						readOnly={fieldType !== 'locations' && fieldType !== 'webinar'}
						aria-invalid={errorsName ? 'true' : 'false'}
						className={`${styles.input}`}
						type='search'
						placeholder={fieldType === 'locations' ? 'Search city/state (max 5)' : fieldType === 'webinar' ? 'Search webinar' : 'Search'}
						onClick={() => (fieldType === 'locations' || fieldType === 'webinar' ? mainDataArray?.length < 5 && setshowMenu(true) : setshowMenu(true))}
						onChange={(e) => (fieldType === 'locations' || fieldType === 'webinar') && mainDataArray?.length < 5 && onLocationChange(e.target.value)}
					/>
					{dataLoading ? (
						<DarkLoader />
					) : (
						<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='gray'>
							<path strokeLinecap='round' strokeLinejoin='round' d='m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z' />
						</svg>
					)}
				</div>

				<div className={`${type === 'vt-availability' ? styles.vt_availabilty : styles.list_wrapper} gray-border shadow transition ${showMenu ? styles.show_select_menu : undefined}`}>
					{menuArray?.length > 0
						? menuArray.map((menuItem, ind) => {
								return (
									<CustomCheckbox
										checked={mainDataArray?.includes(fieldType === 'webinar' ? menuItem?.id?.toString() : fieldType === 'locations' ? menuItem?.name : menuItem?.id?.toString())}
										className={`input custom-select`}
										key={ind}
										type='checkbox'
										labeltitle={menuItem?.name}
										value={menuItem?.name}
										title={menuItem?.name}
										name={registerName}
										onChange={() => (clearErrors(registerName), dataChangeHandler(fieldType === 'webinar' ? menuItem?.id : fieldType === 'locations' ? menuItem?.name : menuItem?.id))}
									/>
								)
						  })
						: fieldType === 'webinar' && <div className={styles.no_webinar}>No webinars found</div>}
				</div>
			</div>
			{suggestedDataArray?.length > 0 &&
				(fieldType !== 'locations' ? (
					<div className={styles.sugs_btns_wrapper}>
						{suggestedDataArray?.map((data) => {
							const { id, name } = data
							return (
								!mainDataArray?.includes(id?.toString()) && (
									<button type='button' key={id} className='primary-border black-color white-btn rotate-svg sml-btn' onClick={() => (dataChangeHandler(id), clearErrors(registerName))}>
										{name}
										<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke='currentColor' className='size-6'>
											<path strokeLinecap='round' strokeLinejoin='round' d='M12 4.5v15m7.5-7.5h-15' />
										</svg>
									</button>
								)
							)
						})}
					</div>
				) : (
					<div className={styles.sugs_btns_wrapper}>
						{suggestedDataArray?.map((data) => {
							const { id, name } = data
							return (
								!mainDataArray?.includes(name) && (
									<button disabled={mainDataArray?.length < 5 ? false : true} type='button' key={id} className='primary-border black-color white-btn rotate-svg sml-btn' onClick={() => (mainDataArray?.length < 5 && dataChangeHandler(name), clearErrors(registerName))}>
										{name}
										<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={3} stroke='currentColor' className='size-6'>
											<path strokeLinecap='round' strokeLinejoin='round' d='M12 4.5v15m7.5-7.5h-15' />
										</svg>
									</button>
								)
							)
						})}
					</div>
				))}
		</div>
	)
}

export default SearchSelectInput
