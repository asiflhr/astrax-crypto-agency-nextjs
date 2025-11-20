import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/sections/PageHeader";
import Section1 from "@/components/sections/our-services/Section1";
import Section9 from "@/components/sections/home/Section9";
import Pagination from "@/components/elements/Pagination";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Our Services" current_page="Our Servicess" />
                <Section1 />
                <Pagination />
                <Section9 />
            </Layout>
        </>
    );
}
