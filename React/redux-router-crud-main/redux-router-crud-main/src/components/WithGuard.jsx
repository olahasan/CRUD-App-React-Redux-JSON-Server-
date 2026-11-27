import React from "react";
import { useSelector } from 'react-redux';

function WithGuard({children}) {
  const newComponent = React.cloneElement(children, {title: 'sad'});
  const { isLoggedIn } = useSelector((state) => state.auth);

  return isLoggedIn ? newComponent : <p>PLEASE LogIn First!</p>;
}

export default WithGuard;


