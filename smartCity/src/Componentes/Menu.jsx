import { Link } from 'react-router-dom';
import estilo from './Menu.module.css';

export function Menu() {
  return (
    
    <nav className={estilo.menuGrid}>
      <Link to ="Home"> <li className={estilo.menuItem}>Home</li></Link>
      <Link to ='Ambientes'><li className={estilo.menuItem}>Ambientes</li></Link>
      <Link to = 'Sensores'><li className={estilo.menuItem}>Sensores</li></Link>
      <Link to = "Historico"><li className={estilo.menuItem}>Histórico</li></Link>
    </nav>

  );
}
