import React from 'react'
import formatCurrency from '../utils/formatCurrency';

function SummaryCards({ transactions }) {

    //  filter income transactions
    const incomeTransactions = transactions.filter((item)=>{
        return item.type === "Income";
    })
    // calculate total income
    const totalIncome = incomeTransactions.reduce((sum,item)=>{
        return  sum + item.amount ;
    },0)

     //  filter expense transactions
    const expenseTransactions = transactions.filter((item)=>{
        return item.type === "Expense";
    })
    // calculate total expense
    const totalExpense = expenseTransactions.reduce((sum,item)=>{
        return  sum + item.amount ;
    },0)

    // total expense
    const totalBalance = totalIncome - totalExpense ;

  return (
    <section className='summary'>
         <div className="card balance">
              <h3>Balance</h3>
              <p>{formatCurrency(totalBalance)}</p>
         </div>

         <div className="card income">
               <h3>Income</h3>
               <p>{formatCurrency(totalIncome)}</p>
         </div>

         <div className="card expense">
              <h3>Expenses</h3>
              <p>{formatCurrency(totalExpense)}</p>
         </div>
    </section>
  )
}

export default SummaryCards;