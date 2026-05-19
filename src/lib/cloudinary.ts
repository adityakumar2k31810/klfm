import { v2 as cloudinary } from "cloudinary";
export const runtime = "nodejs";
// 1. configure cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});

// 2. upload function
export const uploadOnCloudinary = async (fileBuffer: Buffer) => {
  try {
    return new Promise<{ url: string; public_id: string }>(
      (resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "klfm/payments", // organize uploads
          },
          (error, result) => {
            if (error) return reject(error);

            resolve({
              url: result?.secure_url || "",
              public_id: result?.public_id || "",
            });
          }
        );

        stream.end(fileBuffer);
      }
    );
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);
    throw error;
  }
};