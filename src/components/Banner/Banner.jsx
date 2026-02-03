import bannerImg from '../../../images/banner.jpg'
const Banner = () => {
    return (
        <div className="mx-14">
            {/* Banner */}
                <div className="hero bg-[#9538E2]  -mt-4 min-h-screen rounded-lg">
                    <div className="hero-content text-center">
                        <div className="-mt-60">
                            <h1 className="text-5xl text-white font-bold">Upgrade Your Tech Accessorize with <br /> Gadget Heaven Accessories</h1>
                            <p className="py-6 text-white">
                               Explore the latest gadgets that will take your experience to the next level. From smart devices to <br /> the coolest accessories, we have it all!
                            </p>
                            <button className="btn btn-primary px-5 py-2 text-lg font-bold bg-white text-[#9538E2] rounded-full">Shop Now</button>
                        </div>
                    </div>
                </div>

                {/* Banner image */}
                <div className='max-w-[720px] mx-auto -mt-60 flex justify-center p-4 bg-[#d4aff2] rounded-lg'>
                    <img className='w-[700px] h-[363px] object-cover' src={bannerImg} alt="" />
                </div>
           
        </div>
    );
};

export default Banner;