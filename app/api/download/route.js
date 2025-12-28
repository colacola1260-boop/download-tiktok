export const runtime = "edge";

export async function POST(req) {
    const { url } = await req.json();
    if (!url) return Response.json({ success: false });

    const res = await fetch(`https://tikwm.com/api/?url=${encodeURIComponent(url)}`);
    const json = await res.json();

    if (!json.data) return Response.json({ success: false });

    const d = json.data;
    return Response.json({
        success: true,
        title: d.title,
        cover: d.cover,
        duration: d.duration,
        size: d.size,
        author: {
            id: d.author?.id,
            name: d.author?.nickname,
            username: d.author?.unique_id,
            avatar: d.author?.avatar
        },
        music: d.music,
        video_hd: d.hdplay || d.play,
        video_wm: d.wmplay,
        audio: d.music
    });
}
