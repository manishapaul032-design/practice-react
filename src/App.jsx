import React, { useState } from 'react'
import Form from './assets/Components/Form'
import Table from './assets/Components/Table'
import Chart from './ExpensesChart'

const App = () => {
  const [data, setData]= useState([])
  const onSaveHandler= (p)=>{
    setData([...data, p])
    console.log(data);
  }
  return (
     <div>
      
      
      <div className="container">
        <Form onSaveHandler={onSaveHandler}/>
      <Chart/>
        <Table test={data}/>
      </div>
      
    </div>
  )
}

export default App
