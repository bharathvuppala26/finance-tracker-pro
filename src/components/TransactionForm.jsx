import React, { useState , useEffect } from 'react'

function TransactionForm({transactions , setTransactions , editingTransaction  , setEditingTransaction}) {

  //  State
  const [title,setTitle] = useState("");
  const [amount,setAmount] = useState("");
  const [type,setType] = useState("Income");

  useEffect(()=>{
    if(editingTransaction){
        setTitle(editingTransaction.title)
        setAmount(editingTransaction.amount)
        setType(editingTransaction.type)
    }
  },[editingTransaction]);

  function handleAdd(){

    // update the transaction
    if(editingTransaction){
       const updatedTransactions = transactions.map((item)=>{
        if(item.id === editingTransaction.id){  
          return {
          
            id : editingTransaction.id,
            title,
            amount: Number(amount),
            type,
            date: editingTransaction.date
          }       
        
        
        }
        else{
          return item;
        }
       })
        setTransactions(updatedTransactions)
        setEditingTransaction(null)
        setTitle("");
        setAmount("");
        setType("Income");
    }else{

    //Add the transaction

    // validate the form 
    if(!title || !amount){
      alert("Please fill all fields");
      return ;  
    }
    // create new object 
    const newTransaction = {
      id: Date.now(),
      title : title,
      amount: Number(amount),
      type : type,
      date : new Date()
    }
    
    setTransactions([...transactions,newTransaction]);

    setTitle(""),
    setAmount(""),
    setType("Income")

  }
}

  return (
    <div className='form-container'>
      <input type="text" placeholder='Enter Title' value={title} onChange={(event)=>setTitle(event.target.value)}/>
      <input type="number" placeholder='Enter Amount' value={amount} onChange={(event)=>setAmount(event.target.value)}/>
      <select value={type} onChange={(event)=>setType(event.target.value)}>
        <option value="Income">Income</option>
        <option value="Expense">Expense</option>
      </select>
      <button onClick={handleAdd}>{editingTransaction ? "Update Transaction" : "Add Transaction" }</button>
    </div>
  )
}

export default TransactionForm;