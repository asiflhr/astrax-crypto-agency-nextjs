import Link from "next/link";

export default function Section5({ classList }: any) {
    return (
        <>
            {/*crypto-agency about section 5*/}
            <section className={`crypto-agency-about-section-5 position-relative ${classList} bg-dark-2 rounded-bottom-5 overflow-hidden`}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7 pe-lg-5 order-2 order-lg-1 mt-lg-0 mt-8">
                            <form action="#" className="form-group d-flex flex-column gap-3 p-md-5 p-3 wow img-custom-anim-left">
                                <div className="row">
                                    <div className="col-md-6">
                                        <label htmlFor="username" className="text-white fw-semibold mb-2 mt-3">
                                            Your Name
                                        </label>
                                        <input type="text" id="username" className="form-control p-3 rounded-4" placeholder="First Name*" aria-label="username" />
                                        <label htmlFor="phone" className="text-white fw-semibold mb-2 mt-4">
                                            Phone Number
                                        </label>
                                        <input type="text" id="phone" className="form-control p-3 rounded-4" placeholder="Enter Phone Number" aria-label="phone" />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="email" className="text-white fw-semibold mb-2 mt-3">
                                            Your Email
                                        </label>
                                        <input type="text" id="email" className="form-control p-3 rounded-4" placeholder="Enter Your Email" aria-label="email" />
                                        <label htmlFor="company" className="text-white fw-semibold mb-2 mt-4">
                                            Your Company
                                        </label>
                                        <input type="text" id="company" className="form-control p-3 rounded-4" placeholder="Enter Your Company" aria-label="company" />
                                    </div>
                                </div>
                                <div className="col-12">
                                    <label htmlFor="service" className="text-white fw-semibold mb-2 mt-4">
                                        Subject
                                    </label>
                                    <select name="service" className="form-select p-3 rounded-4" id="service" aria-placeholder="Select Services">
                                        <option className="text-dark" selected={true}>
                                            Select Services
                                        </option>
                                        <option className="text-dark" value="service-2">
                                            Service 1
                                        </option>
                                        <option className="text-dark" value="service-2">
                                            Service 2
                                        </option>
                                    </select>
                                </div>
                                <div className="col-12">
                                    <label htmlFor="message" className="text-white fw-semibold mb-2 mt-4">
                                        Describe Message
                                    </label>
                                    <textarea className="form-control p-3 rounded-4" id="message" placeholder="Your Message*" aria-label="message" defaultValue={""} />
                                </div>
                                <div className="note d-flex align-items-center gap-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M5.48482 14.107C4.39616 14.107 3.37216 13.683 2.60216 12.913C1.01282 11.3236 1.01282 8.73697 2.60216 7.14766L8.03882 1.71094L8.88751 2.56028L3.45082 7.99628C2.32951 9.11828 2.32951 10.9429 3.45082 12.0643C3.99416 12.6076 4.71682 12.9069 5.48482 12.9069C6.25282 12.9069 6.97551 12.6076 7.51882 12.0643L12.8975 6.68559C13.5662 6.01694 13.5662 4.92959 12.8975 4.26094C12.2495 3.61228 11.1195 3.61428 10.4728 4.26028L5.20551 9.52359C5.09482 9.63428 5.03416 9.78159 5.03416 9.93828C5.03416 10.095 5.09482 10.2423 5.20616 10.3529C5.42751 10.5763 5.81482 10.5749 6.03616 10.3529L10.4582 5.93159L11.3068 6.78094L6.88551 11.2023C6.18751 11.8989 5.05416 11.8976 4.35751 11.2023C3.66082 10.5056 3.66082 9.37094 4.35751 8.67494L9.62479 3.41231C10.1741 2.86231 10.9068 2.55897 11.6855 2.55897C12.4635 2.55897 13.1955 2.86163 13.7468 3.41231C14.8828 4.54897 14.8828 6.39831 13.7468 7.53497L8.36751 12.913C7.59751 13.683 6.57416 14.107 5.48482 14.107Z"
                                            fill="white"
                                            fillOpacity="0.8"
                                        />
                                    </svg>
                                    <p className="fs-7 text-opacity-75 text-white mb-0">Attach file (Up to 10MB) .pdf, docx,odt, ods, txt, (No file chosen)</p>
                                </div>
                                <div className="d-inline-block">
                                    <button className="btn btn-linear" type="submit" aria-label="get in toch">
                                        get in toch
                                        <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 16 16" fill="none">
                                            <path d="M15.8167 7.55759C15.8165 7.5574 15.8163 7.55719 15.8161 7.557L12.5504 4.307C12.3057 4.06353 11.91 4.06444 11.6665 4.30912C11.423 4.55378 11.4239 4.9495 11.6686 5.193L13.8612 7.375H0.625C0.279813 7.375 0 7.65481 0 8C0 8.34519 0.279813 8.625 0.625 8.625H13.8612L11.6686 10.807C11.4239 11.0505 11.423 11.4462 11.6665 11.6909C11.91 11.9356 12.3058 11.9364 12.5504 11.693L15.8162 8.443C15.8163 8.44281 15.8165 8.44259 15.8167 8.4424C16.0615 8.19809 16.0607 7.80109 15.8167 7.55759Z" fill="#50EEFA" />
                                        </svg>
                                    </button>
                                </div>
                            </form>
                        </div>
                        <div className="col-lg-5 ps-lg-5 order-1 order-lg-2 pt-2">
                            <span className="border-linear btn-text text-white px-3 py-2 rounded-4">Contact With Us</span>
                            <h2 className="mt-3 text-anime-style-3">Join 23K+&nbsp;Companies Who Choose Astrax</h2>
                            <p className="text-white text-opacity-75 wow img-custom-anim-top">We’d love to hear from you! Whether you’re ready to launch your next big crypto project, need expert guidance on blockchain development, or have questions about how we can support your vision, the Astrax team is here to help. Our experts are just a message away, ready to.</p>
                            <p className="text-white text-opacity-75 mb-5 wow img-custom-anim-top">At Astrax Agency, we believe that every great idea deserves the expertise and innovation to bring it to life. Whether you're an entrepreneur stepping into the crypto space for the first time, an established business looking to leverage blockchain technology, or a visionary with a groundbreaking idea, our team is here to guide you at every stage of your journey. From strategy and development to execution and growth, we offer tailored solutions designed to meet your unique needs and help you achieve remarkable success in the ever-evolving world of blockchain and cryptocurrency.</p>
                            <Link href="/about" className="btn btn-primary" data-aos="fade-up">
                                <span className="text-dark"> explore more </span>
                                <i className="fa-solid fa-arrow-right-long text-dark" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
