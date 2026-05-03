import React from 'react'
import { useState,useEffect } from 'react'
import GithubProfile from './GithubProfile'
const App = () => {

    const [isLoading,setIsLoading] = useState(false)
    const[data,setData] = useState(null)

    useEffect( () => {
        const fetchGithubData = async () => {
            try {
                setIsLoading(true)
                const response = await fetch("https://api.github.com/users/soumo-18")
                const data = await response.json()
                console.log(data)
                setData(data)
                
            } catch (error) {
                console.log(error)
            } finally{
                setIsLoading(false)
            }
        }

        fetchGithubData()
    }, [])

  return (
     <GithubProfile data={data} isLoading={isLoading} />
    
  )
}

export default App