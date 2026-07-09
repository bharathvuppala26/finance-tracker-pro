import React from 'react'
import { useState , useEffect } from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import ExpenseChart from './components/ExpenseChart';


function App() {
  //  state
  const [transactions,setTransactions] = useState(()=>{
    const savedTransactions = localStorage.getItem("transactions");

    if(savedTransactions){
      return JSON.parse(savedTransactions);
    }
    return [];
  }
  );
  const [editingTransaction,setEditingTransaction] = useState(null);
  const [darkMode,setDarkMode] = useState(()=>{
    try{
      const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false ;
    }catch{
      return false;
    } 
  });

  useEffect(()=>{
    localStorage.setItem(
      "darkMode",
      JSON.stringify(darkMode)
    );
  },[darkMode])
  useEffect(()=>{
      localStorage.setItem("transactions",JSON.stringify(transactions))
  },[transactions]);

  function handleDelete(id){
      
    const updatedTransactions = transactions.filter((item)=>{
      return item.id !== id
    });

    setTransactions(updatedTransactions);
  }

  function handleEdit(item){
      setEditingTransaction(item);
  }




  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className='container'>
         <Header darkMode = {darkMode}
                 setDarkMode={setDarkMode}
         />
         <SummaryCards transactions={transactions}/>
         <TransactionForm transactions={transactions}
           setTransactions={setTransactions}
           editingTransaction={editingTransaction}
           setEditingTransaction={setEditingTransaction}
         />
         <ExpenseChart transactions={transactions}/>
         <TransactionList transactions={transactions}
            handleDelete = {handleDelete}
            handleEdit = {handleEdit}
          />

      </div>
    </div>
  )
}

export default App;