import dotenv from 'dotenv'
dotenv.config()

// configuring all environment variables in one object
const env={
    port:process.env.PORT!,
    mongodb_uri:process.env.MONGODB_URI!,
    secret_key:process.env.SCERET_KEY!,
    platform_api_url:process.env.PLATFORM_API_URL,
    pi_api_key:process.env.PI_API_KEY,
    cloudName:process.env.CLOUDINARY_CLOUD_NAME,
    apiKey:process.env.CLOUDINARY_API_KEY,
    apiSecret:process.env.CLOUDINARY_API_SECRET

}
export default  env