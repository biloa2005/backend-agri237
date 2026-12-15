import { v2 as cloudinary } from "cloudinary";
import type { UploadApiResponse } from "cloudinary";

function configureCloudinary() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      "Configuration Cloudinary manquante : vérifiez CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY et CLOUDINARY_API_SECRET."
    );
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });
}

export async function uploadImageToCloudinary(
  file: Express.Multer.File,
  folder: string
): Promise<{ url: string; publicId: string }> {
  configureCloudinary();

  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, uploadResult) => {
        if (error) {
          reject(error);
          return;
        }
        if (!uploadResult) {
          reject(new Error("Cloudinary n'a retourné aucun résultat d'envoi."));
          return;
        }
        resolve(uploadResult);
      }
    );

    uploadStream.end(file.buffer);
  });

  if (!result.secure_url) {
    throw new Error("Cloudinary n'a pas retourné d'URL sécurisée pour l'image.");
  }

  return { url: result.secure_url, publicId: result.public_id };
}

export async function deleteCloudinaryImage(publicId: string): Promise<void> {
  configureCloudinary();
  const result = await cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
    invalidate: true,
  });

  if (result.result !== "ok" && result.result !== "not found") {
    throw new Error("La suppression de l'image Cloudinary a échoué.");
  }
}

export async function deleteCloudinaryImageByUrl(url: string): Promise<void> {
  if (!url.startsWith("https://res.cloudinary.com/")) return;

  const parsedUrl = new URL(url);
  const segments = parsedUrl.pathname.split("/").filter(Boolean);
  if (
    parsedUrl.hostname !== "res.cloudinary.com" ||
    segments[1] !== "image" ||
    segments[2] !== "upload"
  ) {
    return;
  }

  const versionIndex = segments.findIndex(
    (segment, index) => index > 2 && /^v\d+$/.test(segment)
  );
  if (versionIndex < 0) return;

  const publicIdSegments = segments.slice(versionIndex + 1);
  const lastSegment = publicIdSegments.at(-1);
  if (!lastSegment) return;

  const extensionIndex = lastSegment.lastIndexOf(".");
  if (extensionIndex > 0) {
    publicIdSegments[publicIdSegments.length - 1] = lastSegment.slice(
      0,
      extensionIndex
    );
  }

  await deleteCloudinaryImage(publicIdSegments.join("/"));
}
