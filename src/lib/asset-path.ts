
export function assetPath(src: string): string {
    if (!src) return src;

    if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) {
        return src;
    }

    const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "")
        .replace(/^\/+|\/+$/g, "");
    const asset = src.startsWith("/") ? src : `/${src}`;

    return basePath ? `/${basePath}${asset}` : asset;
}
