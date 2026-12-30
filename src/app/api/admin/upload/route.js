import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import { getCloudinary } from '@/lib/cloudinary';

const ALLOWED_FOLDERS = new Set([
  'techayask/team',
  'techayask/portfolio',
  'techayask/media',
  'techayask/general',
]);

const ALLOWED_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

function isValidImageBuffer(buf) {
  if (!buf || buf.length < 12) return false;
  // JPEG (FF D8 FF)
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return true;
  // PNG (89 50 4E 47)
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return true;
  // GIF (47 49 46 38)
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) return true;
  // WEBP (RIFF....WEBP)
  if (
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return true;
  }
  return false;
}

export async function POST(request) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const folderRaw = String(formData.get('folder') || 'techayask/general').trim();
    const folder = ALLOWED_FOLDERS.has(folderRaw) ? folderRaw : 'techayask/general';

    if (!file || typeof file === 'string') {
      return NextResponse.json({ message: 'Please select an image file.' }, { status: 400 });
    }

    if (file.type && !ALLOWED_MIMES.has(file.type)) {
      return NextResponse.json(
        { message: 'Only JPG, PNG, WebP, or GIF images are allowed.' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    if (buffer.length > 8 * 1024 * 1024) {
      return NextResponse.json({ message: 'File size exceeds 8MB limit.' }, { status: 400 });
    }

    if (!isValidImageBuffer(buffer)) {
      return NextResponse.json({ message: 'Invalid or corrupted image file.' }, { status: 400 });
    }

    const cloud = getCloudinary();
    const result = await new Promise((resolve, reject) => {
      const stream = cloud.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'gif'],
          transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        },
        (err, uploaded) => (err ? reject(err) : resolve(uploaded))
      );
      stream.end(buffer);
    });

    return NextResponse.json(
      { url: result.secure_url, publicId: result.public_id },
      { status: 201 }
    );
  } catch (err) {
    console.error('Cloudinary upload error:', err);
    return NextResponse.json({ message: 'Image upload failed.' }, { status: 500 });
  }
}
