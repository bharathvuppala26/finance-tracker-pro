import React from 'react'
import { useState } from 'react';
import formatCurrency from '../utils/formatCurrency';

function TransactionList({transactions , handleDelete , handleEdit}) {
    
    // state
    const [search,setSearch] = useState("");
    const [filter,setFilter] = useState("All");
    const [sort,setSort] = useState("Newest");

    const filteredTransactions = transactions.filter((item) => {
        const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === "All" || item.type === filter            
        return matchesSearch && matchesFilter;
    });

    const sortedTransactions = [...filteredTransactions];

    if(sort === "Highest"){
       sortedTransactions.sort((a,b)=>{
        return b.amount - a.amount;
       });
    }
     
    if(sort === "Lowest"){
       sortedTransactions.sort((a,b)=>{
        return a.amount - b.amount;
       });
    }

    if(sort === "A-Z"){
       sortedTransactions.sort((a,b)=>{
        return a.title.localeCompare(b.title);
       });
    }

    if(sort === "Z-A"){
       sortedTransactions.sort((a,b)=>{
        return b.title.localeCompare(a.title);
       });
    }

    if(sort === "Newest"){
       sortedTransactions.sort((a,b)=>{
        return new Date(b.date) - new Date(a.date);
       });
    }

    if(sort === "Oldest"){
       sortedTransactions.sort((a,b)=>{
        return new Date(a.date) - new Date(b.date);
       });
    }

  return (
    <div className='transaction-container'>

        <input type="text" placeholder='🔍 Search...'  value={search} onChange={(e) => setSearch(e.target.value)}/>

        <select value={filter} onChange={(e)=>setFilter(e.target.value)}>
          <option value="All">All</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

        <select value={sort} onChange={(e)=>setSort(e.target.value)}>
            <option value="Newest">Newest</option>
            <option value="Oldest">Oldest</option>
            <option value="Highest">Highest</option>
            <option value="Lowest">Lowest</option>
            <option value="A-Z">A-Z</option>
            <option value="Z-A">Z-A</option>
        </select>

        {
            sortedTransactions.length === 0 ? (
        <div className='empty-state'>
                    <h2>📭 No Transactions</h2>
                      <p>Add your first transaction to get started.</p>
        </div>
            ) : (
            sortedTransactions.map((item)=>{
            return (
        <div className='transaction-item' key={item.id}>
            <div className='transaction-info'>
                      <h3>{item.title}</h3>
                      <small>{new Date(item.date).toDateString()}</small>
            </div>

            <div className='transaction-actions'>
                 <span className={
                    item.type==="Income" ? "amount income-amount" : "amount expense-amount"
                 }
                 >
                    {item.type === "Income" ? "+" : "-"}
                    {formatCurrency(item.amount)}
                </span>  

                <div className='action-buttons'>
                       <button onClick={()=>handleEdit(item)}>
                            ✏️ Edit
                        </button>   

                        <button onClick={() => handleDelete(item.id)}>
                            🗑 Delete
                        </button>  
                </div>     
            </div>
        </div>
        );
    })
   )
  }
        
    </div>
      
  )
}

export default TransactionList;