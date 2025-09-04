import React, { useState } from 'react'
import AddProduct from '../components/home/AddProduct'
import { Link } from 'react-router';
import { MdDelete } from 'react-icons/md';

const Home = () => {

  const initialProduct = [
    {
      name: 'Apple',
      description: 'best apple',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYnc4owRRH-m0i5-4t-xyiRMvzvhu-QAVF_g&s',
    },
    {
      name: 'Banana',
      description: 'best Banana',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYnc4owRRH-m0i5-4t-xyiRMvzvhu-QAVF_g&s',
    },
    {
      name: 'Graps',
      description: 'best Graps',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYnc4owRRH-m0i5-4t-xyiRMvzvhu-QAVF_g&s',
    },
    {
      name: 'Guava',
      description: 'best Guava',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYnc4owRRH-m0i5-4t-xyiRMvzvhu-QAVF_g&s',
    },
  ]

  const [product, setProduct] = useState(initialProduct);
  const dataFromLocalStorage = JSON.parse(localStorage.getItem('products'))

  // latest data from child 
  const handleProductAdd = (singleProduct) => {
    const updatedData = [singleProduct, ...product]
    setProduct(updatedData);
    console.log("updated data", updatedData)
    localStorage.setItem('products', JSON.stringify(updatedData))
  }

  // all product delete 
  const handleAllDelete = () => {
    localStorage.clear();
    location.reload();
  }

  const handleSingleDelete = (i) => { 
    const dataFromLocalStorage = JSON.parse(localStorage.getItem('products'))
    dataFromLocalStorage.splice(i,1)
    localStorage.setItem('products', JSON.stringify(dataFromLocalStorage) )
    location.reload()
  }


  return (
    <div>

      <button onClick={handleAllDelete} >All Product Delete<MdDelete /></button>

      <AddProduct productAdd={handleProductAdd} />

      {/* {product?.map((data) => ( */}
      {dataFromLocalStorage?.map((data, i) => (
        <div key={i}>
          <Link to={`/${i}`}> <h1>{data?.name}</h1></Link>
          <p>{data?.description}</p>
          <img src={data?.image} alt="product_image" />

          <button onClick={ () => handleSingleDelete(i)} ><MdDelete/></button>

        </div>
      ))}
      <br />

    </div>
  )
}

export default Home