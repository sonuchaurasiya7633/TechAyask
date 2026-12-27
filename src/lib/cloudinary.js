import { v2 as cloudinary } from 'cloudinary';

export function getCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
  return cloudinary;
}

export async function destroyCloudinaryAsset(publicId) {
  if (!publicId) return;
  try {
    const cloud = getCloudinary();
    await cloud.uploader.destroy(publicId);
  } catch (err) {
    console.warn('Cloudinary cleanup warning:', err.message);
  }
}
