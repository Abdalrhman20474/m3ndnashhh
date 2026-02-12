import express from "express"
import { Request,Response } from "express"
import mongoose from "mongoose"
//const user = require("./models/User")
const book = require("./models/Book")

const app = express()

mongoose.connect("mongodb+srv://myFirstMongoDBproject_db_user:abalrhman24536@cluster0.znm1wc4.mongodb.net/?appName=Cluster0")
.then(()=>
{
    console.log("connected to mongoDB")
})
.catch((error)=>
{
    console.log("something is wrong according to taht error: ",error)
})

app.use(express.json())

const port = 27017


//GET all books
app.get('/Books',async (req:Request,res:Response)=>
{
    try
    {
       const books =  await book.find()

       //if there is no data
       if(!books)
         return res.status(404).json(
        {
            message: "There is no book to fetch!"
        }) 

        return res.status(200).json(
            {
                message: "all books: ",
                books: books 
            }
        )
    }
    catch(error)
    {
        return res.status(404).json(
            {
                message: "womething went wrong according to the following error",
                error: error
            })
    }
})


//GET book by id
app.get('/Books/:bookID', async (req:Request,res:Response) => 
{
    try
    {  
        const id = req.params.bookID
        const Book = await book.findById(id)

        //if the book does not exist
        if(!Book)
          return res.status(404).json(
        {
            message: "The book you are searching for does not exist!"
        })  


        const totalRatings = Book.Rates.length
        
        let sumOfRates = 0
        Book.Rates.forEach((element: any) => {
             sumOfRates += element.Rate
        });
        
        const averageRate = (totalRatings>0) ? (sumOfRates/totalRatings).toFixed(1) : 0

        return res.status(200).json({
        mrssage: "query done successfully",
        book: Book,
        AverageRate: averageRate 
       })
    }
    catch(error)
    {
      return res.status(404).json(
            {
                message: "womething went wrong according to the following error",
                error: error
            })
    }
})





//PUT
app.put('/Books/:bookID',async (req:Request,res:Response) =>
{
    try
    {
    const id = req.params.bookID
    const updatedData = req.body

    const updatedBook = await book.findByIdAndUpdate(
        id,
        updatedData,
        {new: true , runValidators: true}
    )

    if(!updatedBook)
      return res.status(404).json(
    {
        message: "The book does not exist!"
    })

    return res.status(201).json(
        {
            message: "The book updated!",
            Book: updatedBook
        }
    )
   }
   catch(error)
   {
    return res.status(400).json(
        {
            message: "Something went wrong according to the following error",
            error: error
        }
    )
   }  
})



//PUT (the ratings array)
// app.put('/Books/:bookID',async (req:Request,res:Response)=>
// {
//     try
//     {
//        const id  = req.params.bookID
//        const bookRates = 
//        {
//         userName: req.body.userName,
//         Rate: req.body.rating
//        }

//        const foundBook = await book.findById(id)

//        if(!foundBook)
//          return res.status(404).json(
//           {
//              message: "The book does not exist!"
//           })
      
       
//        foundBook.Rates.push(bookRates)
//        await foundBook.save()
//        return res.status(201).json(
//         {
//             message: "book updated!",
//             Book: foundBook
//         }
//        )

//     }
//     catch(error)
//     {
//         return res.status(400).json(
//             {
//                 message: "something went wrong according  to the following error",
//                 error: error
//             }
//         )
//     }
// })








//POST book
app.post('/Books', async (req:Request,res:Response)=>
{ 

   const {name,author,publishDate,category,numberofpages,rates} = req.body


   if (!name || !author || !publishDate || !category || !numberofpages|| !rates) {
            return res.status(400).json({ 
                error: 'Missing or invalid required fields' 
            });
        }

   const newBook = new book(
    {
      bookName: name,
      Author: author,
      publishDate: publishDate,
      category: category,
      numberOfPages: numberofpages,
      Rates: rates
    }
   )
   try
   {
    await newBook.save()
    return res.status(201).json(
        {
            message: "book created",
            book: 
            {
               bookName: newBook.bookName,
               Author: newBook.Author,
               publishingDate: newBook.publishingDate,
               category: newBook.category,
               numberOfPages: newBook.numberOfPages,
               Rates: newBook.Rates
           }
        }
    )
   }
   catch(error)
   {
    return res.status(400).json({message: "Something went wrong!!"})
   }
})







//DeleteBook
app.delete('/Books/:bookID',async (req:Request,res:Response) =>
{
    try
    {
       const id = req.params.bookID
       const Book = await book.findByIdAndDelete(id)
       if(!Book)
         return res.status(404).json({message: "Not found this book"})
       
       return res.status(200).json(
        {
            message: "Book Deleted successfully",
            book: Book
        })
    }
    catch(error)
    {
        return res.status(400).json({message: "Something went wrong!"})
    }
})





app.listen(port,()=>
{
    console.log("server is running...")
})