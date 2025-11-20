import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/blog-details/Section1";
import Section9 from "@/components/sections/home/Section9";
import Section2 from "@/components/sections/blog-details/Section2";
import Section8 from "@/components/sections/home/Section8";
export default function Home() {
    return (
        <>
            <Layout>
                <Section1 title="How Blockchain is Revolutionizing Industries: A Deep Dive into Real-World Applications" current_page="How Blockchain is Revolutionizing Industries: A Deep Dive into Real-World Applications" />
                <Section2 />
                <Section8 />
                <Section9 />
            </Layout>
        </>
    );
}
