import React, { useState } from 'react'
import { addBookAPI } from '../../services/allAPI'
import { toast } from 'react-toastify'

function SellBooks() {
  
  const [bookDetails, setBookDetails] = useState({
    bookTitle: "",
    author: "",
    noOfPages: "",
    ogPrice: "",
    discountPrice: "",
    imageURL: "",
    language: "",
    publisher: "",
    isbn: "",
    category: "",
    abstract: ""
  })
  const [uploadImages,setUploadImages]=useState([])
const handleChange =(e)=>
{
  setBookDetails({...bookDetails,[e.target.name]:e.target.value})
}
const handleSubmit=async(e)=>
{
  e.preventDefault();
  const form=e.currentTarget
  const {bookTitle,author,noOfPages,ogPrice,discountPrice,imageURL,language,publisher,isbn,category,abstract}=bookDetails

  const token=sessionStorage.getItem('token')
  if(!token)
  {
     return toast.error("Please login again")

  }
  const reqHeader=
  {
    Authorization : `Bearer ${token}`  
  }

  if(bookTitle && author && noOfPages && ogPrice &&discountPrice && imageURL && language && publisher && isbn && category && abstract && uploadImages.length>0)
  {
   try{

    const reqBody=new FormData()
    Object.entries(bookDetails).forEach(([key,value])=>
    {
      reqBody.append(key,value)
    })

    uploadImages.forEach((file)=>
    {
      reqBody.append('uploadImages',file)
    })
    
    const  result=await addBookAPI(reqBody,reqHeader)
    console.log(result)
   if(result.status===200 || result.status ===201)
   {
    toast.success("Book Added Successfully")
    console.log(result.data)
    setBookDetails({bookTitle: "",
    author: "",
    noOfPages: "",
    ogPrice: "",
    discountPrice: "",
    imageURL: "",
    language: "",
    publisher: "",
    isbn: "",
    category: "",
    abstract: ""
  })
  setUploadImages([])
  form.reset()
   }
   }
  catch(err)
   {
    console.log(err)
    toast.error(err.response?.data?.message || "Book adding failed" )
   }
  }
  else{
    toast.info("please fill the form completely!!!")
  }
}
  return (
    <div>
      <div className="bg-gray-200 p-10 my-10 mx-5">
        <h1 className="font-bold text-3xl text-center">Book Details</h1>

        <form onSubmit={handleSubmit}>
          <div className="md:grid grid-cols-2 p-5">

            <div className="px-3">

              {/* Title */}
              <input type="text" name='bookTitle' value={bookDetails.bookTitle} onChange={handleChange} placeholder="Book Title" className="bg-white p-2 placeholder-black my-4 w-full rounded" />
{uploadImages.length} Images Selected
              {/* Author */}
              <input type="text" name='author' value={bookDetails.author} onChange={handleChange} placeholder="Author" className="bg-white p-2 placeholder-black w-full my-4 rounded" />

              {/* No. of Pages */}
              <input type="text" name='noOfPages' value={bookDetails.noOfPages} onChange={handleChange} placeholder="No. of Pages" className="bg-white p-2 placeholder-black w-full my-4 rounded" />

              {/* Image URL */}
              <input type="text" name='imageURL' value={bookDetails.imageURL} onChange={handleChange} placeholder="Image URL" className="bg-white p-2 placeholder-black w-full my-4 rounded" />

              {/* Price */}
              <input type="text" name='ogPrice' value={bookDetails.ogPrice} onChange={handleChange} placeholder="Price" className="bg-white p-2 placeholder-black w-full my-4 rounded" />

              {/* Discount Price */}
              <input type="text" name='discountPrice' value={bookDetails.discountPrice} step="0.01" onChange={handleChange} placeholder="Discount price" className="bg-white p-2 placeholder-black w-full my-4 rounded" />

              {/* Abstract */}
              <textarea rows={5} placeholder="Abstract" name='abstract' value={bookDetails.abstract} onChange={handleChange} className="bg-white p-2 placeholder-black w-full my-4 rounded"></textarea>

            </div>

            <div className="px-3">

              {/* Language */}
              <input type="text" name='language' value={bookDetails.language} onChange={handleChange} placeholder="Language" className="bg-white p-2 placeholder-black w-full my-4 rounded" />

              {/* Publisher */}
              <input type="text" name='publisher' value={bookDetails.publisher} onChange={handleChange} placeholder="Publisher" className="bg-white p-2 placeholder-black w-full my-4 rounded" />

              {/* ISBN */}
              <input type="text" name='isbn' value={bookDetails.isbn} onChange={handleChange} placeholder="ISBN" className="bg-white p-2 placeholder-black w-full my-4 rounded" />

              {/* Category */}
              <input type="text" name='category' value={bookDetails.category} onChange={handleChange} placeholder="Category" className="bg-white p-2 placeholder-black w-full my-4 rounded" />

              {/* Upload Image */}
              <div className="flex flex-col justify-center items-center my-9">
                <label htmlFor="uploading">
                  <input type="file" id="uploading" name="uploadImages" accept='image/*' multiple hidden onChange={(e)=>setUploadImages([...e.target.files])}/>
                  <img
                    width={200}
                    src="https://www.pngall.com/wp-content/uploads/2/Upload-Transparent.png"
                    alt="upload"
                  />
                </label>

                {uploadImages.length>0 && <p className='text-center'>
                 {uploadImages.length} Images Selected </p>}

              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-5">
                <button
                  type="button"
                  className="border px-4 py-2 rounded bg-gray-600 text-white hover:bg-white hover:text-gray-500"
                  onClick={()=>{
                    setBookDetails({bookTitle: "",
    author: "",
    noOfPages: "",
    ogPrice: "",
    discountPrice: "",
    imageURL: "",
    language: "",
    publisher: "",
    isbn: "",
    category: "",
    abstract: ""
  })
setUploadImages([])
e.currentTarget.form.reset()
                  }}
                >
                  RESET
                </button>

                <button
                  type="submit"
                  className="border px-4 py-2 rounded bg-blue-600 text-white hover:bg-white hover:text-blue-500"
                >
                  SUBMIT
                </button>
              </div>

            </div>
          </div>
        </form>

      </div>
  
    </div>
  )
}

export default SellBooks