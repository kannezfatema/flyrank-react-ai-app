import { useState } from 'react'
import { mockMovies } from './data/mockMovies'
import { Header } from './components/Header'
import { SearchBar } from './components/SearchBar'
import { MovieList } from './components/MovieList'

function App() {
  const [query, setQuery] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredMovies = searchTerm
    ? mockMovies.filter((movie) =>
        movie.title.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : mockMovies

  function handleSearch() {
    setSearchTerm(query.trim())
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
