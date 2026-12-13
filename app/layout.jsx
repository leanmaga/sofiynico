import '@fontsource/passions-conflict/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import './globals.css';
import './papeleria.css';
export const viewport = {width:'device-width', initialScale:1, viewportFit:'cover', themeColor:'#ffffff'};
const title = 'Sofi & Nico · ¡Nos casamos!';
const description = '20 de febrero de 2027 · Compartí con nosotros el comienzo de este nuevo capítulo. Abrí nuestra invitación.';
export const metadata = {
  metadataBase: new URL('https://sofiynico.vercel.app'),
  title,
  description,
  alternates: {canonical: '/'},
  openGraph: {
    type: 'website', locale: 'es_AR', url: '/', siteName: 'Sofi & Nico', title, description,
    images: [{url: '/fotos/pareja-puente.jpg', width: 577, height: 1280, type: 'image/jpeg', alt: 'Sofi y Nico juntos en un puente colgante'}],
  },
  twitter: {card: 'summary_large_image', title, description, images: ['/fotos/pareja-puente.jpg']},
};
export default function Layout({children}) {return <html lang="es-AR"><body>{children}</body></html>}
