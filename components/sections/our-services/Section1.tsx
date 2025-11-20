import Link from "next/link";

const services = [
    {
        delay: "0",
        link: "#",
        title: "Machine Learning",
        description: "We resolve your business challenges and offer solutions considering your current state of things and plans. Our aim not just to make a thing but to make data become.",
    },
    {
        delay: "200",
        link: "#",
        title: "Computer Vision",
        description: "We offer comprehensive suite blockchain services designed to drive innovation, the enhance security, and optimize operations across industry. From custom blockchain.",
    },
    {
        delay: "400",
        link: "#",
        title: "Natural Language",
        description: "Our expert team provides tailored solution that meet your unique business needs. The Whether you’re launching new project, On scaling an existing platform, or seeking.",
    },
    {
        delay: "0",
        link: "#",
        title: "Application Development",
        description: "Our services also include blockchain App consulting, cybersecurity audits, Develop tokenization strategies, and blockchain market help you successfully navigate.",
    },
    {
        delay: "200",
        link: "#",
        title: "Cloud Development",
        description: "Astrax Agency is committed to delivering high-impact solutions that create lasting value an future-proof your business in the ever-evolving on cloud digital landscape.",
    },
    {
        delay: "400",
        link: "#",
        title: "Natural Language",
        description: "At Astrax Agency, we offer a diverse range of blockchain and cryptocurrency services tailored meet the evolving needs language  businesses in today’s digital age  goal.",
    },
];

export default function Section1() {
    return (
        <>
            {/*crypto-agency our-services section 1*/}
            <section className="crypto-agency-our-services-section-1 position-relative pt-120 pb-7 bg-dark-2 overflow-hidden">
                <div className="container">
                    <div className="row">
                        {services.map((service, index) => (
                            <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-delay={service.delay}>
                                <div className="card-services position-relative h-100">
                                    <div className="icon-shape icon-80 rounded-circle bg-primary position-absolute top-0 start-0 translate-middle-y ms-5">
                                        <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 48 48" fill="none">
                                            <path d="M21 30V18H25.5C26.2956 18 27.0587 18.3161 27.6213 18.8787C28.1839 19.4413 28.5 20.2044 28.5 21C28.5 21.7956 28.1839 22.5587 27.6213 23.1213C27.0587 23.6839 26.2956 24 25.5 24C26.2956 24 27.0587 24.3161 27.6213 24.8787C28.1839 25.4413 28.5 26.2044 28.5 27C28.5 27.7956 28.1839 28.5587 27.6213 29.1213C27.0587 29.6839 26.2956 30 25.5 30H21Z" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M21 24H25.5" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M24 18V15" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M24 30V33" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M15 9V3" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M24 9V3" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M33 9V3" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M15 45V39" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M24 45V39" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M33 45V39" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M39 15H45" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M39 24H45" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M39 33H45" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M3 15H9" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M3 24H9" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M3 33H9" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M33 9H15C11.6863 9 9 11.6863 9 15V33C9 36.3137 11.6863 39 15 39H33C36.3137 39 39 36.3137 39 33V15C39 11.6863 36.3137 9 33 9Z" stroke="#03061C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>

                                    <div className="card-body">
                                        <Link href={service.link}>
                                            <h6>{service.title}</h6>
                                        </Link>
                                        <p className="text-white text-opacity-75 mt-3">{service.description}</p>
                                        <Link href={service.link} className="btn btn-linear mt-3">
                                            Learn More
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#50EEFA" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
