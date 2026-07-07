import React from 'react'
import axios from 'axios';
function App() {
  let [username, setUsername] = React.useState('');
  let [age, setAge] = React.useState('');
  let [city, setCity] = React.useState('');

  // async function fetchData() {
    // const response = await fetch('http://localhost:5000/');
    // const data =  response.json();
    // data.then((e)=>{
    //   console.log(e);
    // })
    // .catch((e)=>{
    //   console.log(e);
    // })
    // console.log(data);
    
  //   axios.get('http://localhost:5000/')
  //   .then((response)=>{
  //     console.log(response.data);
  //   })
  //   .catch((error)=>{
  //     console.log(error);
  //   })
  // }

  async function getRes() {
    axios.post('http://localhost:5000/', {
      name: username,
      age: age,
      city: city
    })
    .then((response)=>{
      console.log(response.data);
    })
    .catch((error)=>{
      console.log(error);
    })
  }

  
  return (
    <div>
      {/* <button onClick={()=> fetchData()}>
        Fetch Data from Backend
      </button> */}

      <input type="text" placeholder="username" value={username} onChange={(e)=>{setUsername(e.target.value)}} />
      <input type="text" placeholder="age" value={age} onChange={(e)=>{setAge(e.target.value)}}/>
      <input type="text" placeholder="city" value={city} onChange={(e)=>{setCity(e.target.value)}} />
      <button onClick={()=>getRes()}>SEND</button>
    </div>
  )
}

export default App
