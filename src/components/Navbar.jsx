function Navbar(){
    return(
        <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50 flex justify-between">
            <div className="max-w-7xl mx-4 px-6 py-3 flex items-center justify-between">
                <div className="text-2xl font-medium text-orange-500">DigitalBox</div>
            </div>
            <div className="hidden md:flex space-x-5 py-4 text-gray-800 font-normal">
                <a href="#" className="text-20px hover:text-orange-300 transition">Features</a>
                <a href="#pricing" className="text-20px hover:text-orange-300 transition">Pricing</a>
                <a href="#contact" className="text-20px hover:text-orange-300 transition">Contact</a>
            </div>
            <div className="hidden md:flex my-2 mr-3" >
                <button className="border border-orange-500 text-orange-500 px-6 py-1 rounded-2xl">Get started</button>
            </div>
        </nav>
    )
}
export default Navbar