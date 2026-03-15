import Navbar from "./components/Navbar"
import prob1 from "./images/prob1.jpg"
import prob2 from "./images/prob2.jpg"
import prob3 from "./images/prob3.jpg"
import feature1 from "./images/features1.jpg"
import hero from "./images/hero.jpg"

import { FaFacebook, FaInstagram, FaWhatsapp,} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

function Home(){
    return(
        <div>
            <div>
                <Navbar></Navbar>
            </div>
            <div className="flex flex-col md:flex-row mx-4 md:mx-6 md:mt-26 items-center justify-between gap-12 md:gap-24 mt-16 lg:mt-8 ">
                <div className="left-side">
                    <p className="pt-10 pb-6 font-medium text-gray-950 text-2xl md:text-3xl">Your Secure Digital Vault in the cloud</p>
                    <p className="md:text-xl leading-8">Store your images, videos, documents and private<br/>
                    notes in one intelligent, encrypted space now.</p>
                    <div className="mt-8 flex">
                        <button className="bg-orange-400 px-8 py-1 md:px-12 md:py-2 rounded-lg text-amber-50">Start free</button>
                        <button className="border border-gray-500 rounded-lg px-8 py-2 md:px-12 ml-6">Watch demo</button>
                    </div>
                </div>
                <div className="right-side">
                    <img src={hero} className="ml-8 md:ml-0 md:w-2xl lg:w-3xl"></img>
                </div>
            </div>
            <div className="md:mt-28 mb-12">
                <div className="">
                    <h2 className="text-xl font-medium text-orange-400 text-center pb-6">Problem: Your Digital Life Is Scattered</h2>
                </div>
                <div className="flex flex-col md:flex-row gap-12 md:gap-18 lg:gap-10 pt-6 mx-20 md:mx-32 lg:mx-72">
                    <div className="w-3/4 md:w-1/4 rounded-xl bg-white shadow-sm px-4 hover:shadow-2xl">
                        <h2 className="text-base font-medium text-black py-2">Files Everywhere</h2>
                        <p className="text-sm font-light py-2">Documents are scattered across devices, emails, and cloud platforms</p>
                        <img src={prob1}></img>
                    </div>
                    <div className="w-3/4 md:w-1/4 rounded-xl bg-white shadow-sm px-2 hover:shadow-2xl">
                        <h2 className="text-base font-medium text-black py-2">Pictures Mix With Work Documents</h2>
                        <p className="text-sm font-light py-2">Personal memories and professional files tangled together</p>
                        <img className="pb-6" src={prob2}></img>
                    </div>
                    <div className="w-3/4 md:w-1/4 rounded-xl bg-white shadow-sm px-2 hover:shadow-2xl">
                        <h2 className="text-base font-medium text-black py-2">Security Concerns</h2>
                        <p className="text-sm font-light py-2">Sensitive files stored without proper
                            encryption or control
                        </p>
                        <img src={prob3}></img>
                    </div>
                </div>
                <div className="">
                    <p className="text-base text-gray-600 italic text-center pt-8 pb-8">"Digitalbox brings everything into one Secure Eco-system"</p>
                </div>
            </div>
            <div className="text-xl font-medium text-gray-700 text-center pt-4 md:pt-8 pb-8">Features</div>
            <div className="flex flex-col md:flex-row pb-24 ml-4 gap-24">
                <div>
                    <div className="flex pb-6 gap-6">
                        <div className="md:w-64 md:h-24 rounded-xl bg-orange-50 shadow-xl px-6 py-3 mx-1.5">
                            <div>
                                <h3 className="text-base text-orange-400 italic">Smart AI organize</h3>
                                <i></i>
                            </div>
                            <p className="font-light text-xs">Automatically categorizes images, videos, receipts and documents</p>
                        </div>
                        <div className="md:w-64 md:h-24 rounded-xl bg-white shadow-xl px-6 py-3 mx-1.5">
                            <div>
                                <h3 className="text-base text-orange-400 italic">Grade Encryption</h3>
                                <i></i>
                            </div>
                            <p className="font-light text-xs">Your data is encrypted before it even leaves your device</p>
                        </div>
                    </div>
                    <div className="flex  gap-6">
                        <div className="md:w-64 md:h-24 rounded-xl bg-white shadow-xl px-6 py-3 mx-1.5">
                            <div>
                                <h3 className="text-base text-orange-400 italic">Notes and Journal</h3>
                                <i></i>
                            </div>
                            <p className="font-light text-xs">You can write, attach, file, tags and organize</p>
                        </div>
                        <div className="md:w-64 md:h-24 rounded-xl bg-orange-50 shadow-xl px-6 py-3 mx-1.5">
                            <div>
                                <h3 className="text-base text-orange-400 italic">Powerful Search</h3>
                                <i></i>
                            </div>
                            <p className="font-light text-xs">Find any file in seconds with intelligent & context-aware search</p>
                        </div>
                    </div>
                </div>
                <div>
                    <img src={feature1} className="ml-2 px-2 md:ml-0 md:w-2xl lg:w-3xl"></img>
                </div>
            </div>
            <section id="pricing">
            <div className="text-xl font-medium text-gray-700 text-center pt-8 pb-4">Simple, transparent Pricing</div>
            <div className="text-base text-center pb-4">Flexible plans built for secure, intelligent storage. Pay only for
                for what you need while keeping your digital life protected
            </div>
            <div className="my-4 text-center">
                <button className="bg-orange-400 px-6 py-2 rounded-lg text-white">Monthly</button>
                <button className="bg-orange-50 px-8 py-2 rounded-lg">Yearly</button>
            </div>
            <section className="md:flex  gap-8 ml-32 md:ml-6 lg:ml-64">
                <div className=" w-64 rounded-xl bg-white shadow-sm hover:shadow-2xl px-4 py-6  my-12">
                    <div className="flex">
                        <h2 className="font-bold text-xl">$0</h2>
                        <h3 className="text-base text-gray-500 pt- pl-1">/month</h3>
                    </div>
                    <h2 className="font-medium pt-4">Free</h2>
                    <p className="pb-1 text-sm">2GB Secure storage</p>
                    <p className="pb-1 text-sm">Basic file organization</p>
                    <p className="text-sm">Manual folder management</p>
                    <button className="bg-orange-100 text-gray-700 text-sm h-8 w-full rounded-lg px-8 py-1 mt-6 mb-2">Get Started</button>
                </div>
                <div className=" w-64 rounded-xl bg-orange-100 shadow-2xl hover:shadow-xs px-4 py-6  my-12">
                    <div className="flex">
                        <h2 className="font-bold text-xl">$20</h2>
                        <h3 className="text-base text-gray-500 pt- pl-1">/month</h3>
                    </div>
                    <h2 className="font-medium pt-4">Pro (most popular)</h2>
                    <p className="pb-1 text-sm">100GB Secure storage</p>
                    <p className="pb-1 text-sm">Smart AI organization</p>
                    <p className="text-sm">Powerful natural search</p>
                    <p className="pb-1 text-sm">Private encrypted vault</p>
                    <p className="text-sm">Notes and journal</p>
                    <button className="bg-white text-sm h-8 w-full rounded-lg px-8 py-1 mt-6 mb-2">Upgrade to Pro</button>
                </div>
                <div className=" w-64 rounded-xl bg-white shadow-sm hover:shadow-2xl px-4 py-6  my-12">
                    <div className="flex">
                        <h2 className="font-bold text-xl">$32</h2>
                        <h3 className="text-base text-gray-500 pt- pl-1">/month</h3>
                    </div>
                    <h2 className="font-medium pt-4">Premium</h2>
                    <p className="pb-1 text-sm">1TB Storage</p>
                    <p className="pb-1 text-sm">AI auto-categorization</p>
                    <p className="text-sm">Advanced encryption tools</p>
                    <p className="pb-1 text-sm">Digital legacy access</p>
                    <p className="text-sm">Early feature access</p>
                    <button className="bg-orange-100  text-gray-700 text-sm h-8 w-full rounded-lg px-8 py-1 mt-6 mb-2">Go Premium</button>
                </div>
            </section></section>
            <section id="contact" className="mt-12 mb-4 pb-4 bg-gray-200">
                <div className=" ml-24  md:ml-48 md:flex gap-32 px-2 pt-12">
                    <div>
                        <h2 className="text-xl font-medium text-orange-300 ">Join The Conversation</h2>
                        <h4 className="text-base ml-2 font-medium pt-2 ">Let's Connect</h4>
                        <div className="mt-4 ml-2 mb-4 flex gap-4 ">
                            <a href="https://facebook.com" target="_blank" className="text-xl text-blue-600 rounded-full hover:text-gray-900"><FaFacebook/></a>
                            <a href="https://instagram.com" target="_blank" className="text-xl text-pink-500 rounded-full hover:text-gray-900"><FaInstagram/></a>
                            <a href="https://wa.me/254718671212" target="_blank" className="text-xl text-green-500 rounded-full hover:text-gray-900"><FaWhatsapp/></a>
                            <a href="mailto:ronnthecoder@gmail.com" target="_blank" className="text-xl text-gray-500 rounded-full hover:text-gray-900"><MdEmail/></a>
                        </div>
                        <h4 className="text-base pb-2">Get Our Latest Updates</h4>
                        <button className="bg-orange-300 mb-4 px-8 py-1 rounded-lg text-amber-50">Subscribe</button>
                    </div>
                    <div>
                        <h4 className="text-base font-medium pt-9">Quick Links</h4>
                        <nav className="grid italic text-xs ">
                            <a href="#">Home</a>
                            <a href="#pricing">Pricing</a>
                            <a href="#contact">Contact</a></nav>
                    </div>
                    <div>
                        <h4 className="text-base font-medium pt-9">Contact & Legal</h4>
                        <nav className="grid italic text-xs">
                            <a href="#">Blog</a>
                            <a href="#">Privacy policy</a>
                            <a href="#">Terms and conditions</a>
                        </nav>
                    </div>
                </div>
                <footer class="text-center py-4 text-sm text-gray-500">
                    © 2026 | Designed & Developed by 
                    <a href="https://yourportfolio.com" target="_blank" class="text-orange-500 hover:underline">
                    Ronn
                    </a>
                </footer>
            </section>
        </div>
    )
}
export default Home