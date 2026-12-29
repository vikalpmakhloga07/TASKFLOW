interface HeaderProps {
  title: string;
}

function Header({ title }: HeaderProps) {
  return (
    <header className="header">
      <h1>{title}</h1>
      <p>Simple Task Management Board</p>
    </header>
  );
}

export default Header;