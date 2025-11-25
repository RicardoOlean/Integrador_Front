import { Cabecalho } from '../Componentes/Cabecalho';
import { Menu } from '../Componentes/Menu';
import { Rodape } from '../Componentes/Rodape';
import { Outlet } from 'react-router-dom';
import estilo from './Inicial.module.css';
export function Inicial(){
    return(
        <>
            <Cabecalho/>
            <main className={estilo.corpo}>
                {/* <Menu/> */}
                <Outlet/>
            </main>
            <Rodape/>
        </>
    );
}