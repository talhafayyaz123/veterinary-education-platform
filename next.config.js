const nextConfig = {
	reactStrictMode: true,
	swcMinify: true,
	images: {
		 remotePatterns: [
    {
      protocol: 'https',
      hostname: 'dev-api.vetpro360.com',
      port: '',
      pathname: '/storage/**',
    },
    {
      protocol: 'https',
      hostname: 'dev-hiring.vetpro360.com',
      port: '',
      pathname: '/storage/**',
    },
    {
      protocol: 'https',
      hostname: 'px.ads.linkedin.com',
      port: '',
      pathname: '/collect/**',
    },
    {
      protocol: 'http',
      hostname: '127.0.0.1',
      port: '8000',
      pathname: '/storage/**',
    },
    {
      protocol: 'http',
      hostname: '127.0.0.1',
      port: '8001',
      pathname: '/storage/**',
    },
  ],
		domains: ['localhost',"dev-api.vetpro360.com", '127.0.0.1','px.ads.linkedin.com',"127.0.0.1:8000","127.0.0.1:8001", "dev-hiring.vetpro360.com",'web.dvmcentral.com','127.0.0.1', 'dev.web.dvmcentral.com', 'gravatar.com', 'shippo-static.s3.amazonaws.com', 'dev.seller.dvmcentral.com', 'seller.dvmcentral.com', 'dev.api.vetrepfinder.com', 'api.vetrepfinder.com']
	},
	redirects: async () => {
		const redirect_links = [
			'/surgical-instruments/large-animal-surgical-instruments/anesthesia-instruments',
			'/surgical-instruments/large-animal-surgical-instruments/dehorners',
			'/surgical-instruments/large-animal-surgical-instruments/obstetrical-instruments',
			'/surgical-instruments/dental-kits-packs/gv-dental-kits',
			'/surgical-instruments/orthopedic-instruments/bone-tamps',
			'/supplies/diagnostic-instruments/clinical-thermometers',
			'/software-computer-systems/virtual-assistant-software',
			'/supplies/diagnostic-instruments/ent-equipment',
			'/supplies/diagnostic-instruments/otoscopes',
			'/veterinary-medicines/kidney-disease-in-cats',
			'/veterinary-equipment/x-ray-imaging/x-ray-generators',
			'/veterinary-medicines/anal-gland-supplements-for-dogs',
			'/supplies/anesthesia-supplies',
			'/veterinary-equipment/veterinary-dental-units-and-accessories/veterinary-polishing-dental-instruments',
			'/veterinary-medicines/heart-medications-for-dogs',
			'/surgical-instruments/large-animal-surgical-instruments',
			'/surgical-instruments/small-animal-dental-instruments/periotomes',
			'/surgical-instruments/large-animal-surgical-instruments/diagnostic-restraints-instruments',
			'/surgical-instruments/orthopedic-instruments/double-action-rongeurs',
			'/surgical-instruments/orthopedic-surgical-instruments',
			'/gelpi-retractor-standard',
			'/veterinary-equipment/veterinary-tables/stainless-steel-work-tables-carts',
			'/surgical-instruments/orthopedic-instruments/bone-files',
			'/veterinary-equipment/veterinary-tables/grooming-tables',
			'/veterinary-equipment/veterinary-dental-units-and-accessories/veterinary-polishing-dental-instruments/superior-low-speed-handpiece',
			'/veterinary-medicines/eye-care-for-dogs-and-cats',
			'/surgical-instruments/small-animal-dental-instruments/dental-forceps',
			'/surgical-instruments/dental-kits-packs',
			'/surgical-instruments/small-animal-dental-instruments/periosteal-elevator',
			'/surgical-instruments/orthopedic-instruments/bone-chisels',
			'/surgical-instruments/small-animal-dental-instruments/dental-elevators',
			'/surgical-instruments/small-animal-surgical-instruments/surgical-scissors',
			'/surgical-instruments/large-animal-surgical-instruments/large-animal-equipment',
			'/surgical-instruments/small-animal-surgical-instruments',
			'/veterinary-equipment/x-ray-imaging/veterinary-imaging-tables',
			'/surgical-instruments/small-animal-dental-instruments/root-elevators',
			'/veterinary-medicines/vitamin-b12-for-dogs-and-cats',
			'/resources/onlineresources',
			'/supplies/diagnostic-instruments',
			'/surgical-instruments/small-animal-surgical-instruments/surgical-retractors',
			'/spay-neuter-packs-color-coated',
			'/surgical-instruments/small-animal-surgical-instruments/surgical-packs-and-kits',
			'/surgical-instruments/small-animal-surgical-instruments/bandage-scissors',
			'/supplies/diagnostic-instruments/diagnostic-instrument-sets-accessories',
			'/surgical-instruments/small-animal-surgical-instruments/surgical-packs-and-kits/canine-and-feline-spay-pack-ring-coated',
			'/supplies/diagnostic-instruments/laryngoscopes-accessories',
			'/veterinary-equipment/veterinary-tables/stainless-steel-wet-tables-dental-tables',
			'/veterinary-equipment/veterinary-tables/stretchers',
			'/veterinary-equipment/x-ray-imaging/x-ray-supplies',
			'/veterinary-equipment/x-ray-imaging/stationary-x-ray-systems',
			'/supplies/anesthesia-supplies/masks-diaphragms',
			'/supplies/diet-and-food',
			'/supplies/anesthesia-supplies/induction-chambers',
			'/surgical-instruments/luxating-winged-elevator',
			'/veterinary-medicines/probiotics-for-dogs-and-cats',
			'/surgical-instruments/small-animal-surgical-instruments/atraumatic-forceps',
			'/veterinary-equipment/veterinary-tables',
			'/surgical-instruments/small-animal-dental-instruments/dental-probe-and-explorer',
			'/veterinary-equipment/veterinary-tables/stainless-steel-necropsy-tables',
			'/supplies/pet-vet-grooming',
			'/veterinary-equipment/x-ray-imaging/mobile-x-ray-systems',
			'/surgical-instruments/small-animal-dental-instruments',
			'/supplies/diagnostic-instruments/ophthalmoscopy',
			'/surgical-instruments/small-animal-surgical-instruments/dressing-forceps',
			'/veterinary-equipment/veterinary-tables/c-arm-tables',
			'/veterinary-equipment/veterinary-dental-units-and-accessories',
			'/veterinary-equipment/veterinary-tables/equine-surgery-tables',
			'/veterinary-equipment/x-ray-imaging/x-ray-software',
			'/supplies/anesthesia-supplies/oxygen-cells-and-sensors',
			'/surgical-instruments/dental-kits-packs/dental-elevator-sets',
			'/veterinary-equipment/x-ray-imaging',
			'/veterinary-medicines/diabetes-medications-for-dogs-and-cats',
			'/surgical-instruments/orthopedic-instruments/bone-rasps',
			'/supplies/anesthesia-supplies/replacement-parts',
			'/products/hot-selling',
			'/european-style-olsen-hegar-needle-holder-scissors-combination-serrated-tungsten-carbide',
			'/feline-luxating-root-elevator-inside-outside-bent-combo-13mm-tip',
			'/debakey-thoracic-tissue-forceps-25mm',
			'/small-surgical-elevator-no-304',
			'/atraumatic-extraction-forceps',
			'/veterinary-medicines/thyroid-medications-for-dogs-and-cats',
			'/obstetrical-cable-swine-snare',
			'/veterinary-equipment/x-ray-imaging/dental-x-ray-imaging',
			'/supplies/anesthesia-supplies/scavenger-interfaces',
			'/bone-tamps-cross-serrated',
			'/leksell-stille-rongeur',
			'/supplies/diagnostic-instruments/clinical-thermometers',
			'/vendors'
		]

		const redirects = redirect_links.map((url) => {
			return { source: url, destination: 'https://www.dvmcentral.com' + url, permanent: true }
		})

		redirects.push(
			{
				source: '/cart',
				destination: '/',
				permanent: false
			},
			{
				source: '/checkout',
				destination: '/',
				permanent: false
			},
			{
				source: '/gervetusa',
				destination: 'https://www.dvmcentral.com/vendors/gervetusa',
				permanent: true
			},
			{
				source: '/webinars/what-do-i-put-on-this-wound-use-of-moisture-retentive-dressings-and-topical-agents-to-accelerate-wound-healing',
				destination: '/webinars/dressings-and-topicals-to-boost-wound-healing-when-to-use-what',
				permanent: true
			},
			{
				source: '/aboutus',
				destination: '/about-us',
				permanent: true
			},
			{
				source: '/allis-tissue-forceps-4x5-teeth:q*',
				destination: 'https://www.dvmcentral.com/allis-tissue-forceps-4x5-teeth:q*',
				permanent: true
			},
			{
				source: '/speakers/:id(\\d{1,})',
				destination: '/speakers',
				permanent: true
			},
			// {
			// 	source: '/jobs/detail/21-medical-officer',
			// 	destination: '/jobs',
			// 	permanent: true
			// },
			{
				source: '/webinars/what-do-i-put-on-this-wound-use-of-moisture-retentive-dressings-and-topical-agents-to-accelerate-wound-healing',
				destination: '/webinars/dressings-and-topicals-to-boost-wound-healing-when-to-use-what',
				permanent: true
			},
			{
				source: '/courses/categories',
				destination: '/courses-categories',
				permanent: true
			},
			{
				source: '/blog/a-week-of-appreciation-for-veterinary-assistants',
				destination: '/blogs/a-week-of-appreciation-for-veterinary-assistants',
				permanent: true
			},
			{
				source: '/blog/veterinary-nurses-vs-vet-technicians-whats-the-difference',
				destination: '/blogs/veterinary-nurses-vs-vet-technicians-whats-the-difference',
				permanent: true
			},
			{
				source: '/resource',
				destination: '/resources',
				permanent: true
			},

			{
				source: '/blog/6-pet-care-tips-to-keep-your-animals-safe-during-winter',
				destination: '/blogs/6-pet-care-tips-to-keep-your-animals-safe-during-winter',
				permanent: true
			},

			{
				source: '/blog/want-to-progress-as-a-veterinary-nurse-now-you-can',
				destination: '/blogs/want-to-progress-as-a-veterinary-nurse-now-you-can',
				permanent: true
			},

			{
				source: '/resources/blogs',
				destination: '/blogs',
				permanent: true
			},

			{
				source: '/blog/is-veterinary-technician-certification-really-worth-it',
				destination: '/blogs/is-veterinary-technician-certification-really-worth-it',
				permanent: true
			},

			{
				source: '/blog/10-great-ideas-for-celebrating-vet-tech-week-2022',
				destination: '/blogs/10-great-ideas-for-celebrating-vet-tech-week-2022',
				permanent: true
			},

			{
				source: '/blog/7-most-common-dog-surgeries-and-their-purpose',
				destination: '/blogs/7-most-common-dog-surgeries-and-their-purpose',
				permanent: true
			},

			{
				source: '/blog/cat-surgery-guide-for-veterinary-nurses-students-and-technicians',
				destination: '/blogs/cat-surgery-guide-for-veterinary-nurses-students-and-technicians',
				permanent: true
			},

			{
				source: '/blog/9-types-of-vet-tech-careers-that-you-may-choose',
				destination: '/blogs/9-types-of-vet-tech-careers-that-you-may-choose',
				permanent: true
			},
			{
				source: '/webinars/dvm-central-marketplace-virtual-demonstration-conference',
				destination: '/webinars/dvm-central-marketplace-virtual-expo',
				permanent: true
			},
			{
				source: '/webinars/dvm-central-marketplace-virtual-demonstration',
				destination: '/webinars/dvm-central-marketplace-virtual-expo',
				permanent: true
			},
			{
				source: '/news/dvm-central-marketplace-presents-virtual-demonstration',
				destination: '/news/dvm-central-marketplace-presents-virtual-expo',
				permanent: true
			},
			{
				source: '/vet-lexicon',
				destination: '/vet-refs',
				permanent: true
			},
			{
				source: '/vet-lexicon/:slug*',
				destination: '/vet-refs/:slug*',
				permanent: true
			},

			{
				source: '/blogs/a-veterinarian-mauled-by-a-dog-pitbull-vets-and-unethical-practices',
				destination: '/blogs/vet-mauled-by-dog-facts-case-studies-solutions',
				permanent: true
			},

			{
				source: '/resources/programs',
				destination: '/resources/educational-programs',
				permanent: true
			},

			{
				source: '/events',
				destination: '/resources/conferences',
				permanent: true
			},

			{
				source: '/webinars/pruritis-diagnostic-approach-and-management-in-dogs',
				destination: '/webinars/pruritus-diagnostic-approach-and-management-in-dogs',
				permanent: true
			},

			// {
			// 	source: '/webinars/diagnosis-and-treatment-of-diseases-of-the-feline-oral-cavity',
			// 	destination: '/webinars/dvm-central-expo-dental-edition-powered-by-vetandtech',
			// 	permanent: false
			// },

			// {
			// 	source: '/webinars/dvm-central-expo-dental-edition-powered-by-vetandtech',
			// 	destination: '/webinars/dvm-central-expo-dental-edition',
			// 	permanent: true
			// },

			{
				source: '/news',
				destination: '/vet-tech-news',
				permanent: true
			},
			{
				source: '/blogs/discover-the-top-veterinary-conferences-2024-to-learn-and-connect',
				destination: '/blogs/top-veterinary-conferences-2024-to-learn-and-connect',
				permanent: true
			},

			{
				source: '/webinars/rational-approach-to-chronic-vomiting-in-dogs-and-cats',
				destination: '/webinars/rational-approach-to-chronic-diarrhea-in-dogs',
				permanent: true
			},
			{
				source: '/speakers/bonnie-grambow-campbell',
				destination: '/speakers/dr-bonnie-grambow-campbell',
				permanent: true
			},
			{
				source: '/webinars/dvm-central-expo-november-edition-with-15-ce-credits',
				destination: '/webinars/dvm-central-expo-november-edition-with-1-5-ce-credits',
				permanent: true
			},
			{
				source: '/speakers/lindsey-wendt',
				destination: '/speakers/dr-lindsey-wendt',
				permanent: true
			},
			{
				source: '/webinars/virtual-learn-at-lunch-webinar',
				destination: '/webinars/virtual-learn-at-lunch-webinar-powered-by-dvm-central-marketplace',
				permanent: true
			},
			{
				source: '/vt-jobs',
				destination: '/vetpro360-jobs',
				permanent: true
			},
			{
				source: '/webinars/5-ways-to-increase-average-spend-client-year',
				destination: '/past-webinars',
				permanent: true
			}
		)

		return redirects
	}
}

module.exports = nextConfig
