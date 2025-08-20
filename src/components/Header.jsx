const Header = ({ search, setSearch, rightSlot }) => {
  return (
    <header className="app-header">
      <div className="header-content">
        <h1 className="app-title">InkSpire</h1>

        <div className="search-container">
          <div className="search-wrapper">
            <span className="search-icon" aria-hidden="true">
              🔍
            </span>
            <input
              type="text"
              placeholder="Search your notes"
              aria-label="Search notes"
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {rightSlot ? <div className="header-actions">{rightSlot}</div> : null}
      </div>
    </header>
  );
};

export default Header;
