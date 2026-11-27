// import React, { cloneElement } from 'react'
import React from 'react'

const Loading =({loading , error, children}) => {
  
  console.log(children)
  // console.log(children.type.render.displayName)
  // const elementType = children.type.render.displayName;
  const elementType = children?.type?.render?.displayName;
  console.log(elementType)

  const renderHandler = () => {
    if(elementType === 'Button'){
      const cloneButton = React.cloneElement(
        children,
        {disabled: true } ,
        'LOADING...'
        );
      return (
        <> {loading? (cloneButton) : error ? (<> {children} <p className='text-center'><br/>{error}</p> </> ): (children)} </>
      );
    }
    return (
      <>
     {loading ? (
        <p className='text-center'>PLEASE WAIT.. Loading...</p>
        ): error ? (
        <p className='text-center'>{error}</p>
        ): (children )}
    </>
    );
  };
  return renderHandler();


  //   <>
  //   {loading?  
  //      <p className='text-center'>PLEASE WAIT.. Loading...</p>
  //    : error ?
  //      <p className='text-center'>{error}</p>
  //     : children}
  //  </>
  
}

export default Loading







