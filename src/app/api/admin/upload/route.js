import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import { getCloudinary } from '@/lib/cloudinary';

export async function POST(request) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const folderRaw = String(formData.get('folder') || 'techayask/general');
    const folder = folderRaw.replace(/[^a-zA-Z0-9/_-]/g, '');

    if (!file || typeof file === 'string') {
      return NextResponse.json({ message: 'Please select an image file.' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    if (buffer.length > 8 * 1024 * 1024) {
      return NextResponse.json({ message: 'File size exceeds 8MB limit.' }, { status: 400 });
    }

    const cloud = getCloudinary();
    const result = await new Promise((resolve, reject) => {
      const stream = cloud.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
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
    return NextResponse.json({ message: err.message || 'Image upload failed.' }, { status: 500 });
  }
}
