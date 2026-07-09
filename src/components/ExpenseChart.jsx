import React from 'react'
import {PieChart, Pie, Cell, Tooltip , ResponsiveContainer, Legend} from "recharts";

function ExpenseChart({transactions}) {

    const income = transactions.filter((item)=>{
        return item.type === "Income";
    }).reduce((sum,item)=>{
        return sum + item.amount;
    },0)

    const expense = transactions.filter((item)=>{
        return item.type === "Expense";
    }).reduce((sum,item)=>{
        return sum + item.amount;
    },0)

    const total = income + expense ;

    const data = [
        {
            name : "Income",
            value : income
        },
        {
            name : "Expense",
            value : expense
        }
    ]

    const COLORS = ["#22c55e", "#ef4444"];
    const isMobile = window.innerWidth <= 768;


  return (
    <div className='chart-container'>
        {
             total === 0 ? (
        <div className="empty-chart">
            <h3>📊 No Data</h3>
            <p>Add transactions to view the chart.</p>
        </div>
             ) : (
        <ResponsiveContainer width="100%" height={isMobile ? 340 : 270}>
                <PieChart>
                      <Pie 
                         data={data} 
                         dataKey="value"
                         nameKey="name"
                         cx="50%"
                         cy="45%"
                         outerRadius={isMobile ? 100 : 100}                       
                      >
                        {
                            data.map((entry,index) => {
                               return( <Cell 
                                key={index} 
                                fill={COLORS[index]}
                                />
                            )})
                        }
                        </Pie>

                        <Tooltip />

                        <Legend />
                </PieChart>
        </ResponsiveContainer> )
}
    </div>
  )
}

export default ExpenseChart