import { useState, useEffect } from 'react'
import './App.css'

interface DataProps {
  id: number
  title: string
  body: string
}

function App() {
  const [data, setData] = useState<DataProps[]>([])

  useEffect(() => {
    const fetchData = () => {
      fetch('https://jsonplaceholder.typicode.com/posts')
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Ошибка загрузки: ${response.status}`)
          }
          return response.json()
        })
        .then((posts) => setData(posts))
        .catch((error) => {
          console.error('Произошла ошибка:', error)
        })
    }
    fetchData()

    const interval = setInterval(() => {
      fetchData()
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  if (data.length === 0) {
    return (
      <div>
        <h1>Posts:</h1>
        <p>loading...</p>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>Posts:</h1>
      {data.map((post) => {
        return (
          <div className="card" key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </div>
        )
      })}
    </div>
  )
}

export default App
