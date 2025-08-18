import axios from 'axios'
import React,{useState} from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa_payment = () => {
  const{product}=useLocation().state ||{}
// define the two state 
const[phone,setPhone]=useState("")
const[amount,setAmount]=useState("")

 //come up with three states for posting data 
  const[loading,setLoading]=useState("")
  const[success,setSuccess]=useState("")
  const[error,setError]=useState("")

  // define the function of posting data 
  const handlePayment=async(e)=>{
    // prevent the broswer from refreshing 
    e.preventDefault()
    setLoading("Please wait")
    try {
      // intialize a new envelope 
      const formdata =new FormData()
      formdata.append("phone",phone)
      formdata.append("amount","1")
      // post data using axios 
      const response= await axios.post("https://iancharles.pythonanywhere.com/api/mpesa_payment",formdata)
      setLoading("")
      setSuccess(response.data.message)
    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }

  }
 // give path to image 
  const imagepath="https://iancharles.pythonanywhere.com/static/images/"

  return (
    <div className='row justify-content-center mt-4'>
      <h1>Make Payment-Lipa Na MPESA</h1>
       {/* bind the variables  */}
       <h3 className="text-warning">{loading}</h3>
        <h3 className="text-success">{success}</h3>
        <h3 className="text-danger">{error}</h3>
      <div className='col-md-6 card shadow '>
        <img src={imagepath+product.product_photo} alt=""  />
        <h5 className='text-danger text-start'>{product.product_name}</h5>
        <p className='text-start'>{product.product_description}</p>
        <b className='text-warning text-start'>{product.product_cost}</b>
        <form action="" onSubmit={handlePayment}>
        <input type="number" placeholder='Enter phone(2547********)'className='form-control' onChange={(e)=>setPhone(e.target.value)} />
        <input type="submit" value={"Make Payment"} className='form-control btn btn-success'  />
        </form>
    
      
        

      </div>
    
    </div>
  )
}

export default Mpesa_payment