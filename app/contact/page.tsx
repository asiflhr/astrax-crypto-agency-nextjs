import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/contact/Section1";
import Section9 from "@/components/sections/home/Section9";
import PageHeader from "@/components/sections/PageHeader";
import Section5 from "@/components/sections/about/Section5";
export default function Home() {
    return (
        <>
            <Layout>
                <PageHeader title="Contact Us" current_page="Contact Us" />
                <Section1 />
                <Section5 classList="pb-120" />
                <Section9 />
            </Layout>
        </>
    );
}
