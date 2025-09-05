import env from './env'

// cloudinary credentials
export const cloudinaryConfig ={
  cloudName: env.cloudName!,
  apiKey:env.apiKey!,
  apiSecret:env.apiSecret!, 
}