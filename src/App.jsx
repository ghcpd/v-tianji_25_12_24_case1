import React, { useState } from 'react'
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import ImageGallery from './components/ImageGallery'
import Button from './components/Button'
import SearchBar from './components/SearchBar'
import ProductList from './components/ProductList'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Demo</h1>
      </header>
      
      <main className="app-main">
        <section className="demo-section">
          <Counter />
        </section>

        <section className="demo-section">
          <TodoList />
        </section>

        <section className="demo-section">
          <ImageGallery />
        </section>

        <section className="demo-section">
          <Button onClick={() => alert('Clicked')}>
            Click
          </Button>
        </section>

        <section className="demo-section">
          <SearchBar onSearch={(query) => console.log(query)} />
        </section>

        <section className="demo-section">
          <ProductList />
        </section>
      </main>
    </div>
  )
}

export default App

