import React from 'react';
const layouts = ({children}:{children: React.ReactNode}) => {
  return (
     <div>
        <h1 className="text-3xl">Dashboard </h1>
        {children}
           
    </div>

    
  )
}

export default layouts;