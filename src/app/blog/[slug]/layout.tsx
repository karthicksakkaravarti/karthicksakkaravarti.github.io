import { getBlogPosts } from "@/lib/supabase";

export async function generateStaticParams() {
    try {
        const posts = await getBlogPosts();
        if (posts.length > 0) {
            return posts.map((post) => ({
                slug: post.slug,
            }));
        }
    } catch (error) {
        console.error("Error generating static params:", error);
    }

    // Next.js needs a concrete path for this route during static export.
    // Keep the previously published URL available when the blog service is unreachable.
    return [{ slug: "agent-vs-agent-benchmark-5-languages" }];
}

export default function BlogLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
