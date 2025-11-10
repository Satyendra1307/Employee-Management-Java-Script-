import React, { Component } from 'react'
import './Style/Table.css';
export default class App extends Component {
  constructor(){
    super()
    this.state={
      Employee:[
          {id:101,name:"Sonam",age:20,city:"indore",salary:25583},
          {id:102,name:"Ram",age:25,city:"indore",salary:25583},
          {id:103,name:"Mohan",age:28,city:"indore",salary:25583},
          {id:104,name:"Rohan",age:22,city:"indore",salary:25583},
      ]
    }
  }
  add=()=>{
      var ob={
          id:this.idbox.value,
          name:this.namebox.value,
          age:this.agebox.value,
          city:this.citybox.value,
          salary:this.salarybox.value
      }
      this.setState({Employee:[...this.state.Employee,ob]})
      this.clearbox()
    }
    clearbox=()=>{
      this.idbox.value="";
      this.namebox.value="";
      this.agebox.value ="";
      this.citybox.value="";
      this.salarybox.value="";
    }
    delete=(id)=>{
      this.setState({Employee:this.state.Employee.filter((emp)=>emp.id!==id)})
    }
   
  render() {
   
    
    return (
      <div className='main-div'>
        <h1 className='demo'>Employee management</h1>
        <div className='input'>
          <input className='xyz' ref={c=>this.idbox=c} placeholder='enter the id'/><br/>
        <input className='xyz' ref={c=>this.namebox=c} placeholder='enter the name'/><br/>
        <input className='xyz' ref={c=>this.agebox=c} placeholder='enter the age'/><br/>
        <input className='xyz' ref={c=>this.citybox=c} placeholder='enter the city'/><br/>
        <input className='xyz' ref={c=>this.salarybox=c} placeholder='enter the salary'/><br/>
            <button className='xyz button' onClick={this.add}>Submit</button>
        </div>
        
 
        <table className='table'>
          <tr className='table-head' >
                  <th>Id</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th>City</th>
                  <th>Salary</th>
                  {/* <th></th> */}
          </tr>
          {this.state.Employee.map((emp)=>{
            return(
              <tr className='table-data' style={{ border: "1px solid black" }}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.age}</td>
                <td>{emp.city}</td>
                <td>{emp.salary}</td>
                <td>
        <button className='button-del' onClick={() => this.delete(emp.id)}>Delete</button>

                </td>
              </tr>
            )
          })}
        </table>
      </div>
    )
  }
} 



