
const Footer = () => {
    return (
        <div>
            <footer className="bg-base-200 text-base-content p-10 mt-20">
                <div className="flex flex-col text-center">
                     <h1 class="text-3xl text-black font-bold pb-3">Gadget Heaven</h1>
                            <p class="pb-6 text-gray-400">
                              Leading the way in cutting-edge technology and innovation.
                            </p>
                </div>
                <div className=" flex justify-center gap-40 text-base-content p-10">
                    <nav className="text-balance flex flex-col gap-2">
                    <h6 className="font-bold text-xl text-black">Services</h6>
                    <a className="link font-bold text-base text-gray-400">Product Support</a>
                    <a className="link font-semibold text-base text-gray-400">Order Tracking</a>
                    <a className="link font-semibold text-base text-gray-400">Shipping & Delivery</a>
                    <a className="link font-semibold text-base text-gray-400">Returns</a>
                </nav>
                <nav className="text-balance flex flex-col gap-2">
                    <h6 className="font-bold text-xl text-black">Company</h6>
                    <a className="link font-semibold text-base text-gray-400">About us</a>
                    <a className="link font-semibold text-base text-gray-400">Careers</a>
                    <a className="link font-semibold text-base text-gray-400">Contact</a>
                </nav>
                <nav className="text-balance flex flex-col gap-2">
                    <h6 className="font-bold text-xl text-black">Legal</h6>
                    <a className="link font-semibold text-base text-gray-400">Terms of Service</a>
                    <a className="link font-semibold text-base text-gray-400">Privacy policy</a>
                    <a className="link font-semibold text-base text-gray-400">Cookie policy</a>
                </nav>
                </div>
            </footer>
        </div>
    );
};

export default Footer;