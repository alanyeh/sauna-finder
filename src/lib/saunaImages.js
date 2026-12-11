const STORAGE_HOST = 'oqwwxfecnrspcjjwrylx.supabase.co';
export function resizedSaunaImage(src, width) {
  try {
    const url = new URL(src);
    if (url.hostname !== STORAGE_HOST || !url.pathname.startsWith('/storage/v1/object/public/sauna-photos/')) return src;
    url.pathname = url.pathname.replace('/object/public/', '/render/image/public/');
    url.searchParams.set('width', String(width));
    url.searchParams.set('quality', '75');
    return url.href;
  } catch { return src; }
}
