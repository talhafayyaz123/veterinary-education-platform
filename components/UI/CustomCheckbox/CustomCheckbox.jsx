import React from 'react'
import styles from './CustomCheckbox.module.css'

// const CustomCheckbox = forwardRef({ onChange, type, displayType, value, labeltitle, name, className = '', pageType, ref, ...props }) => (
const CustomCheckbox = ({ showCheckboxasRadio, check_error, onChange, type, displayType, value, labeltitle, name, defaultChecked, className = '', pageType, ...props }) => {
	// const { onChange, type, displayType, value, labeltitle, name, className = '', pageType } = props

	return (
		<label className={`${styles.label_wrapper} gray-color ${className}`} htmlFor={name}>
			{labeltitle}

			<input {...props} defaultChecked={defaultChecked} className='checkbox' type={type} name={name} value={value} onChange={onChange} />

			<span className={`${styles.checkmark} ${check_error ? 'input-error' : undefined} checkmark ${type === 'radio' && 'full-radius'} ${type === 'radio' ? styles.radio_check : undefined} ${showCheckboxasRadio ? styles.radio_check : undefined}`}> </span>
		</label>
	)
}

export default CustomCheckbox
