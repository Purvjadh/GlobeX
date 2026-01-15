import { useRouteError,NavLink } from "react-router-dom"

export const ErrorPage = () => {
    const error=useRouteError()
    console.log(error)
    return(

        <>
            <h1>Error Page</h1>
            {error && <p>{error.data}</p>}
            <NavLink to='/'> <button>Go home</button></NavLink>
        </>
    )
}