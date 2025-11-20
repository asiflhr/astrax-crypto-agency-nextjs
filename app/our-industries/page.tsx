import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/our-industries/Section1";
import Section9 from "@/components/sections/home/Section9";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="About Astrax" current_page="about us" />
                <Section1 />
                <Section9 />
            </Layout>
        </>
    );
}
