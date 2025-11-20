import Link from "next/link";

export default function Section2() {
    return (
        <>
            {/*crypto-agency pricing section 2*/}
            <section className="crypto-agency-pricing-section-2 position-relative py-120 bg-dark-2 overflow-hidden">
                <div className="container">
                    <div className="text-center mb-8 position-relative">
                        <span className="border-linear btn-text text-white px-3 py-2 rounded-4">pricing plan</span>
                        <h2 className="mt-3 mb-3 text-anime-style-3">Blockchain Pricing Plans</h2>
                    </div>
                    <div className="row">
                        <div className="col-lg-8 mx-auto">
                            <div className="accordion">
                                <div className="px-0 card collapse-custom mb-3" data-aos="fade-up">
                                    <div className="p-0 card-header">
                                        <Link className="collapsed p-3 fw-semibold justify-content-between d-flex align-items-center" data-bs-toggle="collapse" href="#collapse1">
                                            <h6 className="mb-0 fs-20">
                                                <span>Does Astrax Agency offer custom blockchain solutions?</span>
                                            </h6>
                                            <span className="arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse1" className="collapse" data-bs-parent=".accordion">
                                        <p className="pe-3 text-white text-opacity-75 ps-3">Yes, we can seamlessly integrate blockchain technology with your systems and platforms. Our team ensures a smooth transition while minimizing disruptions to your operations.</p>
                                    </div>
                                </div>
                                <div className="px-0 card collapse-custom mb-3" data-aos="fade-up">
                                    <div className="p-0 card-header">
                                        <Link className="p-3 fw-semibold justify-content-between d-flex align-items-center" data-bs-toggle="collapse" href="#collapse2">
                                            <h6 className="mb-0 fs-20">
                                                <span>Can Astrax help with cryptocurrency payment integration?</span>
                                            </h6>
                                            <span className="arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse2" className="collapse show" data-bs-parent=".accordion">
                                        <p className="pe-3 text-white text-opacity-75 ps-3">Yes, we can seamlessly integrate blockchain technology with your systems and platforms. Our team ensures a smooth transition while minimizing disruptions to your operations.</p>
                                    </div>
                                </div>
                                <div className="px-0 card collapse-custom mb-3" data-aos="fade-up">
                                    <div className="p-0 card-header">
                                        <Link className="collapsed p-3 fw-semibold justify-content-between d-flex align-items-center" data-bs-toggle="collapse" href="#collapse3">
                                            <h6 className="mb-0 fs-20">
                                                <span>How long does it take to complete a blockchain project?</span>
                                            </h6>
                                            <span className="arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse3" className="collapse" data-bs-parent=".accordion">
                                        <p className="pe-3 text-white text-opacity-75 ps-3">Yes, we can seamlessly integrate blockchain technology with your systems and platforms. Our team ensures a smooth transition while minimizing disruptions to your operations.</p>
                                    </div>
                                </div>
                                <div className="px-0 card collapse-custom mb-3" data-aos="fade-up">
                                    <div className="p-0 card-header">
                                        <Link className="collapsed p-3 fw-semibold justify-content-between d-flex align-items-center" data-bs-toggle="collapse" href="#collapse4">
                                            <h6 className="mb-0 fs-20">
                                                <span>Do you provide ongoing support after the project completed?</span>
                                            </h6>
                                            <span className="arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse4" className="collapse" data-bs-parent=".accordion">
                                        <p className="pe-3 text-white text-opacity-75 ps-3">Yes, we can seamlessly integrate blockchain technology with your systems and platforms. Our team ensures a smooth transition while minimizing disruptions to your operations.</p>
                                    </div>
                                </div>
                                <div className="px-0 card collapse-custom mb-3" data-aos="fade-up">
                                    <div className="p-0 card-header">
                                        <Link className="collapsed p-3 fw-semibold justify-content-between d-flex align-items-center" data-bs-toggle="collapse" href="#collapse5">
                                            <h6 className="mb-0 fs-20">
                                                <span>What makes Astrax different from other blockchain agencies?</span>
                                            </h6>
                                            <span className="arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse5" className="collapse" data-bs-parent=".accordion">
                                        <p className="pe-3 text-white text-opacity-75 ps-3">Yes, we can seamlessly integrate blockchain technology with your systems and platforms. Our team ensures a smooth transition while minimizing disruptions to your operations.</p>
                                    </div>
                                </div>
                                <div className="px-0 card collapse-custom mb-3" data-aos="fade-up">
                                    <div className="p-0 card-header">
                                        <Link className="collapsed p-3 fw-semibold justify-content-between d-flex align-items-center" data-bs-toggle="collapse" href="#collapse6">
                                            <h6 className="mb-0 fs-20">
                                                <span>Can blockchain be integrated with existing business systems?</span>
                                            </h6>
                                            <span className="arrow" />
                                        </Link>
                                    </div>
                                    <div id="collapse6" className="collapse" data-bs-parent=".accordion">
                                        <p className="pe-3 text-white text-opacity-75 ps-3">Yes, we can seamlessly integrate blockchain technology with your systems and platforms. Our team ensures a smooth transition while minimizing disruptions to your operations.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="d-flex justify-content-center">
                                <Link href="#" className="btn btn-primary mt-4" data-aos="zoom-in">
                                    <span className="text-dark">sell all faq’s</span>
                                    <i className="bi bi-arrow-right text-dark" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
