const Header = () => {
  return (
    <header className="header">
      <h1 className="header-logo">Ma Boutique</h1>
      <nav>
        <ul className="header-links">
          <li><a href="#">Accueil</a></li>
          <li><a href="#">Produits</a></li>
          <li><a href="#">Panier</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;