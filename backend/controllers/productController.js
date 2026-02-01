import {v2 as cloudinary} from 'cloudinary';
import productModel from '../models/productModel.js';
//adding a product
const addProduct = async (req, res) => {
    try{
        const { name, price, description, category, sizes, popular } = req.body;
        const image1 = req.files.image1 && req.files.image1[0];
        const image2 = req.files.image2 &&  req.files.image2[0];
        

        const images=[image1, image2].filter((item)=> item !== undefined)

        const imagesUrl= await Promise.all(
            images.map(async (image) => {
                let result = await cloudinary.uploader.upload(image.path,{resource_type:`image`} );

                return result.secure_url;
            })
        )
        const productData= {
            name,
            description,
            price: Number(price),
            category,
            image: imagesUrl,
            sizes: JSON.parse(sizes),
            popular: popular === 'true' ? true : false,
            date: Date.now(),
        }
        console.log(productData);

        const product = new productModel(productData);
        await product.save();

        res.json({success:true, message:"Product added successfully"});
        

        
    }catch(error){
        console.log(error);
        res.json({success:false, message:error.message});
    }
}
//list product
// list product with optional category filtering
const listProduct = async (req, res) => {
  try {
    const { category } = req.query; // read category from query string

    const filter = {};
    if (category) {
      filter.category = category; // add category filter if provided
    }

    const products = await productModel.find(filter); // fetch filtered or all products
    res.json({ success: true, products });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//removing a product
const removeProduct = async (req, res) => {
    try{
        await productModel.findByIdAndDelete(req.body.id);
        res.json({success:true, message:"Product removed successfully"});
    }catch(error){
        console.log(error);
        res.json({success:false, message:error.message});
    }

}
//single product
const singleProduct = async (req, res) => {
    try{
        const {productId}= req.body;
        const product = await productModel.findById(productId);
        res.json({success:true, product});
    }catch(error){
        console.log(error);
        res.json({success:false, message:error.message});
    }
}


export { addProduct, listProduct, removeProduct, singleProduct };
