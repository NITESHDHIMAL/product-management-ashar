import React, { useState } from 'react'

const AddProduct = (props) => {


  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState('')

  const handleProductSubmit = (e) => {
    e.preventDefault()
    const singleProduct = { name, description, image }

    if (name.length < 1 || description.length < 1 || image.length < 1) {
      alert('pls fill the form!')
    } else {
      alert('successfully submited')
      // localStorage.setItem('singleproduct', JSON.stringify(singleProduct)  )
      props.productAdd(singleProduct);
    } 
    // console.log(singleProduct)
  }

  return (
    <>
      <form onSubmit={handleProductSubmit}>
        <label htmlFor="">Name</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} /> <br />

        <label htmlFor="">Description</label>
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} /> <br />

        <label htmlFor="">Image</label>
        <input type="text" value={image} onChange={(e) => setImage(e.target.value)} /> <br />

        <button>Submit</button>
      </form>
    </>
  )
}

export default AddProduct