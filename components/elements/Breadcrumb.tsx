import Link from "next/link";

export default function Breadcrumb({ page }: any) {
    return (
        <>
            <Link href="/">
                <span className="text-uppercase text-white fs-7 fw-semibold opacity-50">home</span>
            </Link>
            <i className="fa-solid fa-angle-right text-white fs-7 fw-semibold opacity-75" />
            <span>
                <span className="text-uppercase text-white fs-7 fw-semibold">{page}</span>
            </span>
        </>
    );
}
