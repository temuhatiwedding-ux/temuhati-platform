import { NextRequest, NextResponse } from 'next/server';
import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3'; // 👉 TAMBAHIN DeleteObjectCommand

const s3Client = new S3Client({
    region: 'auto',
    endpoint: `https://${process.env.R2_ACCOUNT_ID?.trim()}.r2.cloudflarestorage.com`,
    credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID?.trim() || '',
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY?.trim() || '',
    },
    forcePathStyle: true,
});

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File;
        const folder = formData.get('folder') as string || 'general';

        if (!file) {
            return NextResponse.json({ error: 'File tidak ditemukan' }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        // Kasih fallback (cadangan) nama kalau file.name undefined biar nggak crash
        const safeName = (file?.name || `upload-${Date.now()}.webp`).replace(/\s+/g, '-');
        const filename = `${folder}/${safeName}`;

        const command = new PutObjectCommand({
            Bucket: process.env.R2_BUCKET_NAME,
            Key: filename,
            Body: buffer,
            ContentType: file.type,
        });

        await s3Client.send(command);

        const publicUrl = `${process.env.NEXT_PUBLIC_R2_URL}/${filename}`;

        return NextResponse.json({ url: publicUrl, success: true });
    } catch (error) {
        console.error('Upload error:', error);
        return NextResponse.json({ error: 'Gagal upload file' }, { status: 500 });
    }
}

// 👇 TAMBAHKAN FUNGSI INI UNTUK NGEHAPUS FILE LAMA DARI R2
export async function DELETE(req: NextRequest) {
    try {
        const { url } = await req.json();
        if (!url) return NextResponse.json({ error: 'URL tidak valid' }, { status: 400 });

        // Potong URL publik biar sisa nama foldernya aja (contoh: thumbnails/file.webp)
        const baseUrl = process.env.NEXT_PUBLIC_R2_URL || '';
        const fileKey = url.replace(`${baseUrl}/`, '');

        const command = new DeleteObjectCommand({
            Bucket: process.env.R2_BUCKET_NAME,
            Key: fileKey,
        });

        await s3Client.send(command);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Delete error:', error);
        return NextResponse.json({ error: 'Gagal hapus file' }, { status: 500 });
    }
}