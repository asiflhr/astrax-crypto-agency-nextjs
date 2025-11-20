import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/pricing/Section1";
import Section9 from "@/components/sections/home/Section9";
import Section2 from "@/components/sections/pricing/Section2";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Pricing" current_page="Pricing" />
                <Section1 />
                <Section2 />
                <Section9 />
            </Layout>
        </>
    );
}
