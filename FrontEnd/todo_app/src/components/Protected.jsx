import { Navigate } from "react-router"

function Protect({children}) {
    if (!localStorage.getItem('login')) {
       return <Navigate to='/login' replace ></Navigate>
    }
    return children

}
export default Protect