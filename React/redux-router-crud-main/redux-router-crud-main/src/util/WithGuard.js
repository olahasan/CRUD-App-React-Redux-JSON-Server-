
import React from 'react'
import { useSelector } from 'react-redux';

function WithGuard(Component) {
    const Wrapper = (props)=>{
        const { isLoggedIn } = useSelector((state)=>state.auth);
        console.log(props)
        return isLoggedIn ? <Component {...props} age='30'/> : <div>PLEASE LOG IN FIRST</div>;
    }
    return Wrapper;
}

export default WithGuard