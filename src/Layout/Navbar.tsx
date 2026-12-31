import Logo from '../components/Logo';
import Menu from '../components/Menu';

export default function NavBar() {
  return (
    <nav className="flex flex-col justify-center mb-10">
      <Logo />
      <Menu />
    </nav>
  );
}
