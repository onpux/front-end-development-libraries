import { APP_NAME } from '../../utils/constants.js';
import '../../styles/navbar.css';

/**
 * Top navigation bar displaying the application title.
 *
 * Single responsibility: present the app identity at the top of the layout.
 * No logic, no state — purely presentational.
 */
export default function Navbar() {
  return (
    <header className="navbar" role="banner">
      <span className="navbar__title">{APP_NAME}</span>
    </header>
  );
}
