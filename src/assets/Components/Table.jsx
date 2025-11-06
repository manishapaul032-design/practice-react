import React, { useState } from "react";

const Table = (props) => {
     const [selectedData, setSelectedData] = useState(null);
    console.log (props.test);


    const showDetails = (data) => {
    setSelectedData(data);
  };

  return (
    <div>
            <table className="table">
                <thead>
                   <tr>
                    <th scope = "col"> SL no. </th>
                    <th scope = "col"> Amount </th>
                    <th scope = "col"> Reason </th>
                    <th scope = "col"> Action </th>
                    </tr> 
                </thead>
<tbody>
{props.test.map((data,index)=>(
    <tr>
        <th scope = "row">{index+1}</th>
        <td>{data.amount}</td>
        <td>{data.reason}</td>
        <td>
                  <button onClick={() => showDetails(data)}>Details</button>
                </td>
    </tr>
)
        
    )}
</tbody>
    


                
            </table>
            {selectedData && (
        <div>
          <h3>Details</h3>
          <p><strong>Amount:</strong> {selectedData.amount}</p>
          <p><strong>Reason:</strong> {selectedData.reason}</p>
        
        </div>
      )}
        </div>
  )
}

export default Table
