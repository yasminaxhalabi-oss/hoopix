import { useContext } from "react"
import { Navigate } from "react-router-dom"

const AuthGuard = (props) => {
    const {user , loading} = (useContext)
    if(loading){
        return<h1>Loading....</h1>
    }
    if(!user){
        return<Navigate to="/login" replace/>
    }
    return <>
    {props.children}
    </> 
}

export default AuthGuard