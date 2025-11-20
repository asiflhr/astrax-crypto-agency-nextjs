import Breadcrumb from "@/components/elements/Breadcrumb";
import Link from "next/link";

interface PageHeaderProps {
    title: string;
    current_page: string;
}

export default function PageHeader({ title, current_page }: PageHeaderProps) {
    return (
        <>
            {/*crypto-agency section 1*/}
            <section className="crypto-agency-home-section-1 position-relative pt-100 overflow-hidden" data-background="assets/imgs/pages/crypto-agency/page-home/home-section-1/img-bg.png">
                <div className="container position-relative z-1 pt-8 text-lg-start text-center">
                    <div className="row align-items-center pb-100">
                        <div className="col-lg-5 col-md-12">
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
                                <Breadcrumb page={current_page} />
                            </div>
                            <h1 className="mt-3 mb-6 text-anime-style-2">{title}</h1>
                        </div>
                        <div className="col-lg-5 ms-auto mt-lg-0 mt-8">
                            <div className="position-relative z-1">
                                <div className="parallax-item">
                                    <img className="wow img-custom-anim-left" src="assets/imgs/pages/crypto-agency/page-home/home-section-1/img-bitcoin.png" alt="AstraX" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="position-relative">
                    <div className="position-absolute top-50 start-50 translate-middle-x w-100 h-50 bg-dark-2" />
                    <div className="container">
                        <div className="row">
                            <div className="token-sale border-linear p-md-8 p-7 rounded-5 position-relative" data-aos="fade-up">
                                <div className="row g-5 align-items-end">
                                    <div className="col-lg-6">
                                        <div className="d-flex gap-4 flex-md-nowrap flex-wrap">
                                            <div className="text-center">
                                                <h2 className="mb-0">70</h2>
                                                <span className="text-white text-opacity-50">Days</span>
                                            </div>
                                            <h2 className="mb-3 text-white text-opacity-50">:</h2>
                                            <div className="text-center">
                                                <h2 className="mb-0">15</h2>
                                                <span className="text-white text-opacity-50">Hours</span>
                                            </div>
                                            <h2 className="mb-3 text-white text-opacity-50">:</h2>
                                            <div className="text-center">
                                                <h2 className="mb-0">35</h2>
                                                <span className="text-white text-opacity-50">Minutes</span>
                                            </div>
                                            <h2 className="mb-3 text-white text-opacity-50">:</h2>
                                            <div className="text-center">
                                                <h2 className="mb-0">11</h2>
                                                <span className="text-white text-opacity-50">Seconds</span>
                                            </div>
                                        </div>
                                        <div className="border-linear p-5 mt-5 rounded-4">
                                            <div className="position-relative py-5">
                                                <div className="progress position-relative overflow-visible" role="progressbar" aria-label="Basic example" aria-valuenow={50} aria-valuemin={0} aria-valuemax={100}>
                                                    <div className="progress-bar rounded-pill wow img-custom-anim-left" style={{ width: "50%" }} />
                                                    <span className="text-primary position-absolute bottom-0 end-50 mb-2 fs-7 fw-medium pe-3">200,000, XRB</span>
                                                </div>
                                                <span className="text-white position-absolute top-0 end-0 mb-2 fs-7 fw-medium">500,000,000 XRB</span>
                                                <span className="text-white text-opacity-50 position-absolute bottom-0 end-0 mt-2 fs-7 fw-medium">RXB RAISED : 500.000</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="d-flex gap-4 ms-lg-8 flex-md-nowrap flex-wrap">
                                            <div className="d-flex align-items-end gap-4">
                                                <div className="position-relative text-center wow fadeInUp">
                                                    <h6 className="mb-0 text-linear">80%</h6>
                                                    <img src="assets/imgs/pages/crypto-agency/page-home/home-section-1/col-1.png" alt="AstraX" />
                                                </div>
                                                <div className="position-relative text-center wow fadeInUp">
                                                    <h6 className="mb-0 text-linear">50%</h6>
                                                    <img src="assets/imgs/pages/crypto-agency/page-home/home-section-1/col-2.png" alt="AstraX" />
                                                </div>
                                                <div className="position-relative text-center wow fadeInUp">
                                                    <h6 className="mb-0 text-linear">60%</h6>
                                                    <img src="assets/imgs/pages/crypto-agency/page-home/home-section-1/col-3.png" alt="AstraX" />
                                                </div>
                                                <div className="position-relative text-center wow fadeInUp">
                                                    <h6 className="mb-0 text-linear">70%</h6>
                                                    <img src="assets/imgs/pages/crypto-agency/page-home/home-section-1/col-4.png" alt="AstraX" />
                                                </div>
                                            </div>
                                            <div className="ms-md-auto mx-auto mt-auto text-center">
                                                <h6 className="text-primary">
                                                    Tokens sale <br className="d-block" />
                                                    <span className="text-white">allocation</span>
                                                </h6>
                                                <Link href="/pricing" className="btn btn-linear text-nowrap text-capitalize">
                                                    Buy Tokens
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="banner position-absolute top-0 start-0 z-0">
                    <img data-aos="fade-down-right" src="assets/imgs/pages/crypto-agency/page-home/home-section-1/ellipse.png" alt="AstraX" />
                </div>
            </section>
        </>
    );
}
