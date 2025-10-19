import axios from 'axios'
import React, { useState } from 'react'
import styles from './DeleteAcc.module.css'
import { DarkLoader } from '../../Loader/Loader'
import { baseApiUrl } from '../../../utils/config'
import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import Cookies from 'js-cookie'

const DeleteAcc = ({ setModal, setmodalAlertType, setpopupMsg, setshowpopupMsg, setredirectedToJobProfilePages }) => {
	const router = useRouter()
	const { data: session } = useSession()
	const [loading, setloading] = useState(false)
	const [disableBtn, setdisableBtn] = useState(false)

	const Modal = () => {
		setModal(false)
		setTimeout(() => {
			setmodalAlertType(null)
		}, 500)
	}

	const onDelete = async () => {
		setloading(true)
		setdisableBtn(true)

		const res = await axios.get(`${baseApiUrl}/delete-user-account/${session?.user?.id}`)
		setshowpopupMsg(true)

		setpopupMsg(() => res?.data?.message)
		if (res?.data?.success) {
			setTimeout(() => {
				setloading(false)
				setshowpopupMsg(false)
				signOut({ redirect: false })
				Cookies.remove('vet_tech_user_id')
				setredirectedToJobProfilePages(false)
				router?.push('/')
			}, 2000)

			setdisableBtn(false)
		}
	}

	return (
		<div className={styles.main_wrapper}>
			<div className={`${styles.delete_wrapper} inner-sec-p`}>
				<div className={styles.inner_wrapper}>
					<h4 className='red-color'>Are you sure, you want to delete your account?</h4>
					<p>You can recover your account within 60 days by contacting on info@vetandtech.com.</p>
				</div>
				<div className={styles.inner_wrapper}>
					<div className={styles.btn_wrapper}>
						<button disabled={disableBtn} className={`btn ${loading && styles.loader_btn}`} onClick={() => onDelete()}>
							<span>Yes</span>
							{loading && <DarkLoader alertType='delete' className={styles.red_loader} />}{' '}
						</button>
						<button className={`btn ${styles.no_btn}`} onClick={() => Modal()}>
							No
						</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default DeleteAcc
