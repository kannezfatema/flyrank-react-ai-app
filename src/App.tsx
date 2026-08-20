import { useState } from 'react'
import { mockMovies } from './data/mockMovies'
import { Header } from './components/Header'
import { SearchBar } from './components/SearchBar'
import { MovieList } from './components/MovieList'

function normalizeSearchTerm(value: string) {
  return value.trim().toLowerCase()
}

function App() {
  const [query, setQuery] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const normalizedSearchTerm = normalizeSearchTerm(searchTerm)

  const filteredMovies = normalizedSearchTerm
    ? mockMovies.filter((movie) =>
        movie.title.toLowerCase().includes(normalizedSearchTerm),
      )
    : mockMovies

  function handleSearch() {
    setSearchTerm(normalizeSearchTerm(query))
  }

  return (
    <div className="app">
      <Header />
      <SearchBar value={query} onChange={setQuery} onSearch={handleSearch} />
      <main>
        <MovieList movies={filteredMovies} />
      </main>
    </div>
  )
}

export default App
