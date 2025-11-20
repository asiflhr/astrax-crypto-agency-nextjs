import Link from "next/link";

const industries = [
    {
        delay: "0",
        link: "#",
        img: "img-1.png",
        title: "Cyber Security",
        description: "In the rapidly evolving world of blockchain and cryptocurrency, security is paramount. At Astrax Agency, we understand unique.",
    },
    {
        delay: "200",
        link: "#",
        img: "img-2.png",
        title: "Real Estate",
        description: "Blockchain technology is revolutionizing the real estate industry, and Astrax Agency is at the forefront of this transformation.",
    },
    {
        delay: "400",
        link: "#",
        img: "img-3.png",
        title: "Marketing",
        description: "In the fast-paced world of cryptocurrency and blockchain, an strong, targeted best marketing strategy essential standing.",
    },
    {
        delay: "0",
        link: "#",
        img: "img-4.png",
        title: "Finance",
        description: "Blockchain cryptocurrency reshaping the financial landscape, offering best unprecedented opportunities crypto.",
    },
    {
        delay: "200",
        link: "#",
        img: "img-5.png",
        title: "Medical Devices",
        description: "Blockchain technology has the potential to transform the medical devices industry by mdedial enhancing security, traceability.",
    },
    {
        delay: "400",
        link: "#",
        img: "img-6.png",
        title: "Education",
        description: "Blockchain technology is revolutionizing the education sector by providing best innovative solutions for of credential.",
    },
    {
        delay: "0",
        link: "#",
        img: "img-7.png",
        title: "E-commerce",
        description: "Blockchain technology is reshaping the e-commerce industry, offering new ways to enhance security, streamline payments.",
    },
    {
        delay: "200",
        link: "#",
        img: "img-8.png",
        title: "Pharma",
        description: "Blockchain technology is transforming the pharmaceutical industry by enhancing of supply chain transparency, of ensuring.",
    },
    {
        delay: "400",
        link: "#",
        img: "img-9.png",
        title: "Banking",
        description: "Blockchain technology is revolutionizing the banking industry by offering secure, transparent, and efficient solutions that.",
    },
];

export default function Section1() {
    return (
        <>
            {/*crypto-agency industries section 1*/}
            <section className="crypto-agency-industries-section-1 position-relative pt-120 pb-150 bg-dark-2 overflow-hidden">
                <div className="container">
                    <div className="row g-4">
                        {industries.map((item, index) => (
                            <div className="col-lg-4 col-md-6" key={index}>
                                <div className="card-industries h-100" data-aos="fade-up" data-aos-delay={item.delay}>
                                    <div className="card-img zoom-img">
                                        <Link href={item.link}>
                                            <img className="w-100" src={`assets/imgs/pages/crypto-agency/page-industries/${item.img}`} alt={item.title} />
                                        </Link>
                                    </div>
                                    <div className="card-body text-center">
                                        <Link href={item.link}>
                                            <h6>{item.title}</h6>
                                        </Link>
                                        <p className="text-white text-opacity-75 mt-3">{item.description}</p>
                                        <Link href={item.link} className="btn btn-linear mt-3">
                                            Learn More
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#50EEFA"></path>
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
