import { baseApiUrl } from "../utils/config";

function generateWebinarsSiteMap(data) {
  return `<?xml version="1.0" encoding="UTF-8"?>
	<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  This XML files contain${data?.data?.length > 1 ? "s" : ""} ${
    data?.data?.length
  } Url${data?.data?.length > 1 ? "s" : ""}
	 ${data?.data
     ?.map((webinar) => {
       const { loc, lastmod, priority } = webinar;
       return `<url>
								<loc>${`${loc}`}</loc>
                <lastmod>${`${lastmod}`}</lastmod>
								<priority>${`${priority}`}</priority>
							</url>`;
     })
     .join("")}
	</urlset>
	 `;
}

const webinarSitemap = () => {};

export default webinarSitemap;

export async function getServerSideProps({ res }) {
  // We make an API call to gather the URLs for our site
  const request = await fetch(`${baseApiUrl}/sitemap/webinar`);
  const data = await request.json();

  // We generate the XML sitemap with the data
  const sitemap = generateWebinarsSiteMap(data);

  res.setHeader("Content-Type", "text/xml");
  // we send the XML to the browser
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}
