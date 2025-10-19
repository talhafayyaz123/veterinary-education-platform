export const GTM_ID = 'GTM-TSVQ9D8'

export const pageview = (url) => {
	window.dataLayer.push({
		event: 'pageview',
		page: url
	})
}
