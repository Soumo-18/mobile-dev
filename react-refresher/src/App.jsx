import React, { useState } from "react"

function App() {
const [darkMode,setDarkMode] = useState(false)

const onToggleTheme = () => {
    setDarkMode(!darkMode)
    console.log(darkMode)
}

    return (
        <div 
        style={{
            height: "100vh",        
            backgroundColor: darkMode ? "rgb(3, 4, 3)" : "#ffffff",
            color: darkMode ? "#fbfbfb" : "rgb(18, 26, 18)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            transition:"0.5s"
        }}>
            <h1>Welcome TO MOBILE DEV!!!!!</h1>  
            <button onClick={onToggleTheme}>Toogle Theme</button>
            
        </div>
    )
}

export default App