import React, { useState } from 'react'

const Form = ({onSaveHandler}) => {
    const [amount, setAmount]= useState("")
    const [reason, setReason]= useState("")
    const [formdata, setFormData] = useState("")
    


    const onAmountChange = (e) =>{
        setAmount(e.target.value)
        e.preventDefault();
        
    }

    const onReasonChange = (e) =>{
         
        setReason(e.target.value)
        e.preventDefault();
        
    }

    const onClickHandler = (e)=>{
        e.preventDefault();

        const result ={
            amount : amount,
            reason : reason
        }
        onSaveHandler(result)
    }


  return (
    <div>
      <form >
        <label >Amount</label>
        <input type="text" onChange={onAmountChange}/><br/><span>{formdata.amount&& formdata.amount}</span><br/>
        <label>Reason</label>
        <input type="text" onChange={onReasonChange}/><br/><span>{formdata.reason&& formdata.reason}</span><br/>
        <button onClick={onClickHandler}>Submit</button>
    </form>
    </div>
  )
}

export default Form
