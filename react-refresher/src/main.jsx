import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// const h1 = React.createElement(
//   "h1",
//   {
//     className:'title',
//     id:"heading"
//   },
//   "Welcome to Mobile Dev"
// )

let name ="soumo"

createRoot(document.getElementById("root")).render(
  <>
    <h1 className='title' id='heading'>
      Welcome to Mobile Dev {name}
    </h1>
    <App/>
  </>

)



