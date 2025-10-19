import React, { useState } from 'react'
import CustomCheckbox from '../CustomCheckbox/CustomCheckbox'
import styles from './CustomSelectInput.module.css'
import { DarkLoader } from '../../Loader/Loader'

const CustomSelectInput = ({ error, data, defaultOption, name, onChange, onClick, showSelectMenu, setshowSelectMenu, placeholder, className = '', index, dataLoading, isChecked, pageType, addS }) => {
	const [searchVal, setsearchVal] = useState('')
	const [noData, setnoData] = useState(false)

	const searchHandler = async (val) => {
		let noDataFound = await data?.filter((country) => country?.name?.toLowerCase().includes(val.toLowerCase()))
		if (noDataFound.length === 0) {
			setnoData(true)
		} else setnoData(false)
	}

	// close dropdown if clicked elsewhere
	if (typeof window !== 'undefined') {
		let listWrapper = document.querySelectorAll('.list-container')
		document.body.addEventListener('mousedown', (e) => {
			e.stopPropagation()
			if (showSelectMenu) {
				if (!listWrapper[index]?.contains(e.target)) {
					setshowSelectMenu(false)
					setTimeout(() => {
						setsearchVal('')
					}, 300)
				} else {
					return
				}
			}
		})
	}

	return (
		<div className={`${styles.input} ${styles.list_container} ${className} ${error ? 'input-error' : 'gray-border'} list-container`} tabIndex={0}>
			<div className={`white-bg ${styles.val_wrapper}`} onClick={() => setshowSelectMenu(!showSelectMenu)}>
				{dataLoading ? (
					<DarkLoader />
				) : (
					<div className={`gray-color`} style={{ textTransform: pageType === 'availability' ? 'capitalize' : undefined }}>
						{defaultOption}
						{pageType === 'availability' ? addS : ''}
					</div>
				)}
				<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
					<path strokeLinecap='round' strokeLinejoin='round' d='M19.5 8.25l-7.5 7.5-7.5-7.5' />
				</svg>
			</div>

			{data?.length > 0 && (
				<div className={`${styles.list_wrapper} gray-border ${showSelectMenu && styles.show_select_menu} shadow transition `}>
					{data?.length > 5 && (
						<div className={`${styles.searh_wrapper} gray-border`}>
							<input
								type='search'
								placeholder={placeholder}
								value={searchVal}
								onChange={(e) => {
									setsearchVal(e.target.value), searchHandler(e.target.value)
								}}
							/>
							<svg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' strokeWidth={1.5} stroke='var(--gray-icon)'>
								<path strokeLinecap='round' strokeLinejoin='round' d='M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z' />
							</svg>
						</div>
					)}

					{data
						?.filter((data) => {
							if (searchVal === '') {
								return data
							} else if (data?.name?.toLowerCase().includes(searchVal.toLowerCase())) {
								return data
							}
						})
						?.map((data, i) => {
							return (
								<CustomCheckbox
									checked={isChecked ? isChecked : defaultOption == data?.name ? true : false}
									className='custom-select'
									key={i}
									type='radio'
									labeltitle={data?.name}
									value={data?.id ? data?.id : data?.name}
									title={data?.name}
									name={name}
									onChange={onChange}
									onClick={(e) => {
										onClick && onClick(e),
											setTimeout(() => {
												setsearchVal('')
											}, 200)
									}}
								/>
							)
						})}
					{noData && <div className={`${styles.no_data} red-color`}>No {name} found</div>}
				</div>
			)}
		</div>
	)
}

export default CustomSelectInput
