import axios from 'axios';
//const axios = require("axios")
/// ?????????????????

const response = axios.get("http://localhost:3000/course")
.then(response => 
{
    console.log(response.data)
    document.getElementById("courseString").innerText = response.text;
})
.then(error => {console.log("ERROR")})