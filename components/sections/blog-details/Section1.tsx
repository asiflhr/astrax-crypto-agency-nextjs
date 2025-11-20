import Link from "next/link";

export default function Section1({ current_page, title }: any) {
    return (
        <>
            {/*crypto-agency blog-details section 1*/}
            <section className="crypto-agency-blog-details-section-1 position-relative overflow-hidden " data-background="assets/imgs/pages/crypto-agency/page-home/home-section-1/img-bg.png">
                <div className="container position-relative z-1 pt-200 pb-250 text-lg-start text-center">
                    <div className="row align-items-center">
                        <div className="col-12">
                            <div className="border-linear px-3 py-2 rounded-pill d-flex flex-wrap align-items-center justify-content-center gap-2 d-inline-flex">
                                <div className="icon-shape icon-xs rounded-circle bg-white bg-opacity-10">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={12} height={14} viewBox="0 0 12 14" fill="none">
                                        <g clipPath="url(#clip0_1753_12338)">
                                            <path d="M10.5014 -3.20276L8.70529 5.39811L21.29 4.19478L23.1088 -5.99395L10.5014 -3.20276Z" fill="#0D6EFD" />
                                            <path d="M17.9141 4.68369L9.26678 7.61895L16.6304 17.3865L26.7201 13.6545L17.9141 4.68369Z" fill="#0D6EFD" />
                                            <path d="M14.4175 14.86L7.45756 9.23125L2.32904 20.3249L10.7267 26.7347L14.4175 14.86Z" fill="#0D6EFD" />
                                            <path d="M3.58832 16.998L5.18831 8.36329L-7.36828 9.82875L-8.95481 20.0511L3.58832 16.998Z" fill="#0D6EFD" />
                                            <path d="M-3.71123 9.17773L4.86876 6.06324L-2.71708 -3.54654L-12.7212 0.394484L-3.71123 9.17773Z" fill="#0D6EFD" />
                                            <path d="M-0.278672 -0.775724L6.80914 4.70537L11.6846 -6.49062L3.14132 -12.7224L-0.278672 -0.775724Z" fill="#0D6EFD" />
                                        </g>
                                    </svg>
                                </div>
                                <Link href="/">
                                    <span className="text-capitalize text-white fs-7 fw-semibold opacity-50">home</span>
                                </Link>
                                <i className="fa-solid fa-angle-right text-white fs-7 fw-semibold opacity-75" />
                                <span className="text-capitalize text-white fs-7 fw-semibold">{current_page}</span>
                            </div>
                            <h1 className="mt-3 mb-6 text-anime-style-1">{title}</h1>
                            <div className="d-flex flex-wrap gap-2 align-items-center card-information mt-80">
                                <Link href="#" className="d-flex align-items-center me-6">
                                    <img className="rounded-circle avatar avatar-lg" src="assets/imgs/pages/crypto-agency/page-contact/avatar-1.png" alt="AstraX" />
                                    <p className="text-white mb-0 ms-3 fw-bold">Kristin Watson</p>
                                </Link>
                                <div className="time d-flex align-items-center pe-3 me-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={22} viewBox="0 0 20 22" fill="none">
                                        <path
                                            d="M5.61627 0C5.80006 0 5.97633 0.0811248 6.1063 0.225528C6.23626 0.369931 6.30927 0.565783 6.30927 0.77V2.2099H13.7511V0.7799C13.7511 0.575683 13.8241 0.379831 13.9541 0.235428C14.084 0.0910248 14.2603 0.0099 14.4441 0.0099C14.6279 0.0099 14.8042 0.0910248 14.9341 0.235428C15.0641 0.379831 15.1371 0.575683 15.1371 0.7799V2.2099H17.82C18.345 2.2099 18.8484 2.44153 19.2197 2.85388C19.591 3.26622 19.7997 3.82551 19.8 4.4088V19.8011C19.7997 20.3844 19.591 20.9437 19.2197 21.356C18.8484 21.7684 18.345 22 17.82 22H1.98C1.45504 22 0.951572 21.7684 0.580278 21.356C0.208985 20.9437 0.000262479 20.3844 0 19.8011L0 4.4088C0.000262479 3.82551 0.208985 3.26622 0.580278 2.85388C0.951572 2.44153 1.45504 2.2099 1.98 2.2099H4.92327V0.7689C4.92353 0.564874 4.99666 0.369304 5.12659 0.225139C5.25653 0.0809736 5.43265 -2.0819e-07 5.61627 0ZM1.386 8.5162V19.8011C1.386 19.8878 1.40136 19.9736 1.43122 20.0537C1.46107 20.1337 1.50482 20.2065 1.55998 20.2678C1.61514 20.3291 1.68062 20.3777 1.75269 20.4109C1.82475 20.444 1.90199 20.4611 1.98 20.4611H17.82C17.898 20.4611 17.9752 20.444 18.0473 20.4109C18.1194 20.3777 18.1849 20.3291 18.24 20.2678C18.2952 20.2065 18.3389 20.1337 18.3688 20.0537C18.3986 19.9736 18.414 19.8878 18.414 19.8011V8.5316L1.386 8.5162ZM6.60033 16.0809V17.9135H4.95V16.0809H6.60033ZM10.7247 16.0809V17.9135H9.07533V16.0809H10.7247ZM14.85 16.0809V17.9135H13.1997V16.0809H14.85ZM6.60033 11.7062V13.5388H4.95V11.7062H6.60033ZM10.7247 11.7062V13.5388H9.07533V11.7062H10.7247ZM14.85 11.7062V13.5388H13.1997V11.7062H14.85ZM4.92327 3.7488H1.98C1.90199 3.7488 1.82475 3.76587 1.75269 3.79904C1.68062 3.83221 1.61514 3.88082 1.55998 3.94211C1.50482 4.0034 1.46107 4.07615 1.43122 4.15623C1.40136 4.2363 1.386 4.32213 1.386 4.4088V6.9773L18.414 6.9927V4.4088C18.414 4.32213 18.3986 4.2363 18.3688 4.15623C18.3389 4.07615 18.2952 4.0034 18.24 3.94211C18.1849 3.88082 18.1194 3.83221 18.0473 3.79904C17.9752 3.76587 17.898 3.7488 17.82 3.7488H15.1371V4.7707C15.1371 4.97492 15.0641 5.17077 14.9341 5.31517C14.8042 5.45958 14.6279 5.5407 14.4441 5.5407C14.2603 5.5407 14.084 5.45958 13.9541 5.31517C13.8241 5.17077 13.7511 4.97492 13.7511 4.7707V3.7488H6.30927V4.7608C6.30927 4.96502 6.23626 5.16087 6.1063 5.30527C5.97633 5.44968 5.80006 5.5308 5.61627 5.5308C5.43247 5.5308 5.25621 5.44968 5.12624 5.30527C4.99628 5.16087 4.92327 4.96502 4.92327 4.7608V3.7488Z"
                                            fill="white"
                                        />
                                    </svg>
                                    <p className="mb-0 text-white text-opacity-75 ms-2">October 6, 2025</p>
                                </div>
                                <div className="d-flex align-items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 20 20" fill="none">
                                        <g clipPath="url(#clip0_1761_26338)">
                                            <path
                                                d="M14.9869 10.7812C14.9869 11.2127 14.6371 11.5624 14.2057 11.5624H13.4504C13.0189 11.5624 12.6692 11.2127 12.6692 10.7812C12.6692 10.3497 13.0189 9.99994 13.4504 9.99994H14.2057C14.6371 9.99994 14.9869 10.3497 14.9869 10.7812ZM10.7291 9.99994H5.39059C4.95911 9.99994 4.60935 10.3497 4.60935 10.7812C4.60935 11.2127 4.95911 11.5624 5.39059 11.5624H10.7291C11.1606 11.5624 11.5104 11.2127 11.5104 10.7812C11.5104 10.3497 11.1606 9.99994 10.7291 9.99994ZM14.6093 5.39059H5.39059C4.95911 5.39059 4.60935 5.74036 4.60935 6.17184C4.60935 6.60332 4.95911 6.95308 5.39059 6.95308H14.6093C15.0408 6.95308 15.3905 6.60332 15.3905 6.17184C15.3905 5.74036 15.0408 5.39059 14.6093 5.39059ZM19.9999 3.12498V13.8215C19.9999 15.5446 18.598 16.9465 16.8749 16.9465H8.76757L6.26125 19.4529C5.0879 20.6262 3.07291 19.7858 3.07291 18.1322V16.9461C1.37366 16.9183 0 15.5273 0 13.8215V3.12498C0 1.40187 1.40187 0 3.12498 0H16.8749C18.5981 0 19.9999 1.40187 19.9999 3.12498ZM18.4374 3.12498C18.4374 2.26342 17.7365 1.56249 16.8749 1.56249H3.12498C2.26342 1.56249 1.56249 2.26342 1.56249 3.12498V13.8215C1.56249 14.6831 2.26342 15.384 3.12498 15.384C3.95783 15.384 4.6354 16.0616 4.6354 16.8944V18.1322C4.6354 18.4025 4.9647 18.5397 5.15638 18.348L7.67796 15.8264C7.96327 15.5412 8.34257 15.3841 8.746 15.3841H16.8749C17.7365 15.3841 18.4374 14.6831 18.4374 13.8216V3.12498H18.4374Z"
                                                fill="white"
                                            />
                                        </g>
                                    </svg>
                                    <p className="mb-0 text-white text-opacity-75 ms-1">17 comments</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="position-absolute bottom-0 end-0 d-none d-md-block">
                        <img data-aos="fade-up" data-aos-delay={400} src="assets/imgs/pages/crypto-agency/page-contact/img-bitcoin.png" alt="AstraX" />
                    </div>
                </div>
                <div className="banner position-absolute top-0 start-0 z-0">
                    <img data-aos="fade-down-right" src="assets/imgs/pages/crypto-agency/page-home/home-section-1/ellipse.png" alt="AstraX" />
                </div>
            </section>
        </>
    );
}
