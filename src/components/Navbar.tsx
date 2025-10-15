export default function Navbar() {
    return (
        <div className="w-full flex justify-between items-center">
            <div className="relative">
                <img
                    src="/images/sap-logo.svg"
                    alt="logo"
                    className="w-44 h-20"
                />
            </div>
            <p className="text-[40px] font-medium">Bursa Efek Jakarta</p>
        </div>
    );
}
