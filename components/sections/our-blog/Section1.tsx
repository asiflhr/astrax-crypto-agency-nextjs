import Link from "next/link";

const bloglist = [
    {
        delay: "0",
        link: "/blog-details",
        link_author: "#",
        img: "img-1.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "How Blockchain is Revolutionizing Industries: A Deeps Dive into Real",
        description: "Blockchain is no longer just about cryptocurrency; it has evolved into and transformative technology",
    },
    {
        delay: "200",
        link: "/blog-details",
        link_author: "#",
        img: "img-2.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "Decentralized Finance (DeFi): The Future Best of Banking Explained",
        description: "Blockchain is no longer just about cryptocurrency; it has evolved into and transformative technology",
    },
    {
        delay: "400",
        link: "/blog-details",
        link_author: "#",
        img: "img-3.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "How Smart Contracts Are Crypto Redefining Business Operations",
        description: "Blockchain is no longer just about cryptocurrency; it has evolved into and transformative technology",
    },
    {
        delay: "0",
        link: "/blog-details",
        link_author: "#",
        img: "img-4.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "Why Blockchain is Essential For Supply Chain Best Transparency",
        description: "Blockchain is no longer just about cryptocurrency; it has evolved into and transformative technology",
    },
    {
        delay: "200",
        link: "/blog-details",
        link_author: "#",
        img: "img-5.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "Blockchain And Cybersecurity: Strengthening Digital Defenses",
        description: "Blockchain is no longer just about cryptocurrency; it has evolved into and transformative technology",
    },
    {
        delay: "400",
        link: "/blog-details",
        link_author: "#",
        img: "img-6.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "A Beginner’s Guide to Launching First Blockchain Cryptocurrency",
        description: "Blockchain is no longer just about cryptocurrency; it has evolved into and transformative technology",
    },
    {
        delay: "0",
        link: "/blog-details",
        link_author: "#",
        img: "img-7.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "AI in Healthcare: Revolutionizing Diagnosis and Treatment",
        description: "Blockchain is no longer just about cryptocurrency; it has evolved into and transformative technology",
    },
    {
        delay: "200",
        link: "/blog-details",
        link_author: "#",
        img: "img-8.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "The Rise of Edge AI: Bringing Intelligence Closer to the User",
        description: "Blockchain is no longer just about cryptocurrency; it has evolved into and transformative technology",
    },
    {
        delay: "400",
        link: "/blog-details",
        link_author: "#",
        img: "img-9.png",
        time: "26 August 2025",
        author: "Alex Roy",
        title: "Generative AI in Creative Industries: Transforming Art",
        description: "Blockchain is no longer just about cryptocurrency; it has evolved into and transformative technology",
    },
];

export default function Section1() {
    return (
        <>
            {/*crypto-agency blog section 1*/}
            <section className="crypto-agency-blog-section-1 position-relative pt-120 pb-6 bg-dark-2 overflow-hidden">
                <div className="container">
                    <div className="row g-4">
                        {bloglist.map((item, index) => (
                            <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-delay={item.delay}>
                                <div className="card-industries zoom-img">
                                    <div className="card-img overflow-hidden">
                                        <Link href={item.link}>
                                            <img className="w-100" src={`assets/imgs/pages/crypto-agency/page-blog/${item.img}`} alt="AstraX" />
                                        </Link>
                                    </div>
                                    <div className="card-body">
                                        <div className="d-flex align-items-center card-information mt-2">
                                            <div className="time d-flex align-items-center pe-3 me-2">
                                                <svg xmlns="http://www.w3.org/2000/svg" width={20} height={22} viewBox="0 0 20 22" fill="none">
                                                    <path
                                                        d="M5.61627 0C5.80006 0 5.97633 0.0811248 6.1063 0.225528C6.23626 0.369931 6.30927 0.565783 6.30927 0.77V2.2099H13.7511V0.7799C13.7511 0.575683 13.8241 0.379831 13.9541 0.235428C14.084 0.0910248 14.2603 0.0099 14.4441 0.0099C14.6279 0.0099 14.8042 0.0910248 14.9341 0.235428C15.0641 0.379831 15.1371 0.575683 15.1371 0.7799V2.2099H17.82C18.345 2.2099 18.8484 2.44153 19.2197 2.85388C19.591 3.26622 19.7997 3.82551 19.8 4.4088V19.8011C19.7997 20.3844 19.591 20.9437 19.2197 21.356C18.8484 21.7684 18.345 22 17.82 22H1.98C1.45504 22 0.951572 21.7684 0.580278 21.356C0.208985 20.9437 0.000262479 20.3844 0 19.8011L0 4.4088C0.000262479 3.82551 0.208985 3.26622 0.580278 2.85388C0.951572 2.44153 1.45504 2.2099 1.98 2.2099H4.92327V0.7689C4.92353 0.564874 4.99666 0.369304 5.12659 0.225139C5.25653 0.0809736 5.43265 -2.0819e-07 5.61627 0ZM1.386 8.5162V19.8011C1.386 19.8878 1.40136 19.9736 1.43122 20.0537C1.46107 20.1337 1.50482 20.2065 1.55998 20.2678C1.61514 20.3291 1.68062 20.3777 1.75269 20.4109C1.82475 20.444 1.90199 20.4611 1.98 20.4611H17.82C17.898 20.4611 17.9752 20.444 18.0473 20.4109C18.1194 20.3777 18.1849 20.3291 18.24 20.2678C18.2952 20.2065 18.3389 20.1337 18.3688 20.0537C18.3986 19.9736 18.414 19.8878 18.414 19.8011V8.5316L1.386 8.5162ZM6.60033 16.0809V17.9135H4.95V16.0809H6.60033ZM10.7247 16.0809V17.9135H9.07533V16.0809H10.7247ZM14.85 16.0809V17.9135H13.1997V16.0809H14.85ZM6.60033 11.7062V13.5388H4.95V11.7062H6.60033ZM10.7247 11.7062V13.5388H9.07533V11.7062H10.7247ZM14.85 11.7062V13.5388H13.1997V11.7062H14.85ZM4.92327 3.7488H1.98C1.90199 3.7488 1.82475 3.76587 1.75269 3.79904C1.68062 3.83221 1.61514 3.88082 1.55998 3.94211C1.50482 4.0034 1.46107 4.07615 1.43122 4.15623C1.40136 4.2363 1.386 4.32213 1.386 4.4088V6.9773L18.414 6.9927V4.4088C18.414 4.32213 18.3986 4.2363 18.3688 4.15623C18.3389 4.07615 18.2952 4.0034 18.24 3.94211C18.1849 3.88082 18.1194 3.83221 18.0473 3.79904C17.9752 3.76587 17.898 3.7488 17.82 3.7488H15.1371V4.7707C15.1371 4.97492 15.0641 5.17077 14.9341 5.31517C14.8042 5.45958 14.6279 5.5407 14.4441 5.5407C14.2603 5.5407 14.084 5.45958 13.9541 5.31517C13.8241 5.17077 13.7511 4.97492 13.7511 4.7707V3.7488H6.30927V4.7608C6.30927 4.96502 6.23626 5.16087 6.1063 5.30527C5.97633 5.44968 5.80006 5.5308 5.61627 5.5308C5.43247 5.5308 5.25621 5.44968 5.12624 5.30527C4.99628 5.16087 4.92327 4.96502 4.92327 4.7608V3.7488Z"
                                                        fill="white"
                                                    />
                                                </svg>
                                                <p className="mb-0 fs-18 text-white fw-semibold ms-2">{item.time}</p>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <svg xmlns="http://www.w3.org/2000/svg" width={21} height={20} viewBox="0 0 21 20" fill="none">
                                                    <path d="M4.96094 17.5C4.96094 14.2783 7.57261 11.6667 10.7943 11.6667C14.0159 11.6667 16.6276 14.2783 16.6276 17.5M14.1276 5.83333C14.1276 7.67428 12.6352 9.16667 10.7943 9.16667C8.95332 9.16667 7.46094 7.67428 7.46094 5.83333C7.46094 3.99238 8.95332 2.5 10.7943 2.5C12.6352 2.5 14.1276 3.99238 14.1276 5.83333Z" stroke="white" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                                <Link href={item.link_author} className="mb-0 fs-18 text-white fw-semibold ms-2">
                                                    {item.author}
                                                </Link>
                                            </div>
                                        </div>
                                        <Link href={item.link}>
                                            <h6 className="fs-22 mt-3">{item.title}</h6>
                                        </Link>
                                        <p className="text-white text-opacity-75 mt-2">{item.description}</p>
                                        <Link href={item.link} className="btn btn-linear mt-3">
                                            Read More
                                            <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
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
