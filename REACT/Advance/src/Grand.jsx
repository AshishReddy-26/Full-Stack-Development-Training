// import React from 'react'

// const Grand = ({name}) => {
//   return (
//     <div>
//       <h1>Finally got grand child name:{name}</h1>
//     </div>
//   );
// };

// export default Grand;

import { nameContext } from "./App";
import { useContext } from "react";

const Grand = () => {
  const name = useContext(nameContext); // don't destructure here
  return (
    <div>
      <h1>{name}</h1>
    </div>
  );
};

export default Grand;
