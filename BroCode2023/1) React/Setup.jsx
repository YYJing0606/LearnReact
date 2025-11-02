/*
1) Open terminal in VS Code and run:
npm create vite@latest

2) If face problem below:
npm : File D:\Third Part App\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system. For more information, see about_Execution_Policies at https:/go.microsoft.com/fwlink/?LinkID=135170.
At line:1 char:1
+ npm create vite@latest
+ ~~~
    + CategoryInfo          : SecurityError: (:) [], PSSecurityException
    + FullyQualifiedErrorId : UnauthorizedAccess

Steps 1:
Change execution policy in PowerShell. Run following command in PowerShell as administrator:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

Steps 2:
Asked to confirm, type 'Y' and press Enter

Steps 3:
Try again in VS Code

3) Write project name

4) Select framework (React)

5) Select variant (JavaScript)

6) Change directory to project folder using cd command
cd my-react-app

7) Issue command:
npm install

8) Start server:
npm run dev

9) Open browser and navigate to:
http://localhost:5173
*/
/*
Project folder explanation:
- node_modules: Contains all dependencies installed by npm
- public: Contains static assets that available via URL
- src: Contains source code of application
    - assets: Contains images and videos
    - components: Contains React components
    - App.jsx: Main application component
    - main.jsx: Entry point of application
    - index.css: Global styles for application
- index.html: Main HTML file of application
- package.json: Contains metadata about project and dependencies
*/
/*  Sample project files: App.jsx
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
*/