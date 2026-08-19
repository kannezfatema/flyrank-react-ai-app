interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onSearch: () => void
}

export function SearchBar({ value, onChange, onSearch }: SearchBarProps) {
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    onSearch()
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="search"
        className="search-bar__input"
        placeholder="Search movies and series..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Search movies"
      />
      <button type="submit" className="search-bar__button">
        Search
      </button>
    </form>
  )
}
