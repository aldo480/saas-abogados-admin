// Import como componente React
import ArticulosIcon from '../assets/svg/dashboard/articulosAzul.svg';
import CalendarioIcon from '../assets/svg/dashboard/calendarioAzul.svg';
import VisitasIcon from '../assets/svg/dashboard/visitasAzul.svg';
import EscribirIcon from '../assets/svg/dashboard/escribirAzul.svg';
import AnaliticasIcon from '../assets/svg/dashboard/analiticasAzul.svg';

import relojIcon from '../assets/svg/appointment/relojAzul.svg';
import completadoIcon from '../assets/svg/appointment/completadoAzul.svg';
import calendarioIcon2 from '../assets/svg/appointment/calendarioAzul.svg';
import addIcon from '../assets/svg/appointment/addAzul.svg';

import clientIcon from '../assets/svg/analytics/visitantes.svg';
import paginaIcon from '../assets/svg/analytics/pagina.svg';
import relojIcon2 from '../assets/svg/analytics/reloj.svg';
import consultaIcon from '../assets/svg/analytics/consulta.svg';

import dashboardIcon from '../assets/svg/login/dashboard.svg'; 
import webIcon from '../assets/svg/login/web.svg'; 

import balanzaIcon from '../assets/svg/home/balanza.svg';

// Import como URL (string) - usa ?url
import articulosBUrl from '../assets/svg/dashboard/articuloBlanco.svg?url';
import calendarioBUrl from '../assets/svg/dashboard/calendarioBlanco.svg?url';
import visitasBUrl from '../assets/svg/dashboard/visitasBlanco.svg?url';
import EscribirUrl from '../assets/svg/dashboard/escribirAzul.svg?url';


export function svg() {
  return {
    // Como componentes React
    articulos: ArticulosIcon,
    calendario: CalendarioIcon,
    calendario2: calendarioIcon2,
    visitas: VisitasIcon,
    escribir: EscribirIcon,
    analiticas: AnaliticasIcon,
    reloj: relojIcon,
    reloj2: relojIcon2,
    completado: completadoIcon,
    add: addIcon,
    client: clientIcon,
    pagina: paginaIcon,
    consulta: consultaIcon,
    dashboard: dashboardIcon,
    web: webIcon,
    balanza: balanzaIcon
  };
}

export function svgUrls() {
  return {
    // Como URLs (strings) para imágenes
    articulos: articulosBUrl,
    calendario: calendarioBUrl,
    visitas: visitasBUrl,
    escribir: EscribirUrl,
  };
}