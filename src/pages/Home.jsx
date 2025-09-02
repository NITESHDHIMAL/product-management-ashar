import React from 'react'
import AddProduct from '../components/home/AddProduct'

const Home = () => {

  const product = [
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


  // const UpdatedData = [ ...product, singledata]


  const newSingledata =  localStorage.getItem('singleproduct')

  
  // console.log("newSingledata", newSingledata)

  localStorage.

  return (
    <div>

      <AddProduct/>

      {product?.map((data) => (
        <div>
          <h1>{data?.name}</h1>  
          <p>{data?.description}</p>
          <img src={data?.image} alt="product_image" />
        </div>
      ))}
      <br />

    </div>
  )
}

export default Home