import { useState } from "react";
import styles from './home.module.css';
import { svg } from "../../hooks/useSvg";

const fakeApi = () => {
    const Icon = svg();
    const [informacionPersonal, setinformacionPersonal] = useState([
        {
            svg: <Icon.articulos className={styles.img} /> ,
            titulo: 'Mensaje'
        },
        {
            svg: <Icon.escribir className={styles.img} fill="#f59e0b" />,
            titulo: 'Me'
        },
        {
            svg: <Icon.dashboard className={styles.img} />,
            titulo: 'Client'
        }
    ])
    return {
        informacionPersonal,
        setinformacionPersonal
    };
}

export default fakeApi;
