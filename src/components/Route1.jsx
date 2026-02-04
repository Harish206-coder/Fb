
import { Route, Routes } from "react-router-dom"
import { Home } from "./Home"
import { Login } from "./Login"
import { Content } from "./Content"
import { Account } from "./Account"

export const Route1=()=>{
    return(
      <div>
       <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/Login' element={<Login/>}/>
       <Route path='/Content' element={<Content/>}/>
       <Route path='/Account' element={<Account/>}/>
       </Routes>
      </div>  
    )
  }