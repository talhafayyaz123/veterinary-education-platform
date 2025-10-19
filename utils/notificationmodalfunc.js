import axios from 'axios'
import { vetProBaseApiUrl } from './config'
import { lockScroll } from './scrollLock'

// notification modal opon
const handleNotification = async (slug, setModal, session, setModalData, setfilterLoading) => {
	setfilterLoading(true)
	const res = await axios.get(`${vetProBaseApiUrl}/vetpro360-jobs/${slug}`, {
		headers: {
			type: session?.user?.id
		}
	})
	setModalData(res?.data?.data)
	setfilterLoading(false)
	setModal(true)
	lockScroll()
}

export { handleNotification }
