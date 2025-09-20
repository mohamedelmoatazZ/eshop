import React from 'react'
import { FaFacebookF, FaInstagram, FaLinkedin, FaLocationArrow, FaMobile } from 'react-icons/fa6';

const FooterLinks = [
    {
        title: "Home",
        link: "/#",
    },
    {
        title: "About",
        link: "#about",
    },
    {
        title: "Contact",
        link: "#contact",
    },
    {
        title: "Blog",
        link: "#blog",
    },
];
const Footer = () => {
    return (
        <div className='dark:bg-gray-950 ml-10 sm:ml-0' id="about">
            <div className="container">
                <div className="grid md:grid-cols-3 pb-20 pt-5">
                    {/* Company Details */}

                    <div className='py-8 px-4'>
                        <a
                            href=""
                            className="text-primary font-semibold tracking-widest text-2xl uppercase sm:text-3xl"
                        >
                            Eshop
                        </a>
                        <p className='text-gray-600 lg:pr-24 pt-3 dark:text-white/70'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam nam mollitia.</p>
                        <p className='text-gray-500 mt-4 '>Made with ❤ Mohamed Elmoataz</p>
                        <a
                            href="https://mail.google.com/mail/u/0/#inbox"
                            target='_blank'
                            className="inline-block bg-primary/90 text-white py-2 px-4 mt-4 text-sm rounded-full"
                        >
                            Send us an Email
                        </a>

                    </div>



                    {/* Footer Links */}

                    <div className='col-span-2 grid grid-cols-2 sm:grid-cols-3 md:pl-10'>
                        <div className='py-8 px-4'>
                            <h1 className='text-xl font-bold sm:text-left mb-3'>Important Links</h1>
                            <ul className='space-y-3'>
                                {FooterLinks.map((data, index) => (
                                    <li key={index}>
                                        <a href={data.link}
                                            className='text-gray-600 dark:text-gray-400 hover:text-black hover:dark:text-white duration-300'
                                        >
                                            {data.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Second Links */}

                        <div className='py-8 px-4'>
                            <h1 className='text-xl font-bold sm:text-left mb-3'>Quick Links</h1>
                            <ul className='space-y-3'>
                                {FooterLinks.map((data, index) => (
                                    <li key={index}>
                                        <a href={data.link}
                                            className='text-gray-600 dark:text-gray-400 hover:text-black hover:dark:text-white duration-300'
                                        >
                                            {data.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Company Address */}
                        <div>
                            <div className="py-8 px-4 col-span-2 sm:col-auto">
                                <h1 className="text-xl font-bold sm:text-left mb-3">
                                    Company Address
                                </h1>

                                <div className="flex items-center gap-3">
                                    <FaLocationArrow />
                                    <p>Cairo, Egypt</p>
                                </div>

                                <div className="flex items-center gap-3 mt-6">
                                    <FaMobile />
                                    <p>+20 100 123 4567</p>
                                </div>

                                {/* Socail Links */}

                                <div className='flex items-center gap-3 mt-6'>
                                    <a href="https://www.instagram.com/m7md_elmoataz?igsh=ZWJocmducGRpOWl2" target='_blank'>
                                        <FaInstagram className='text-3xl hover:text-primary duration-300' />
                                    </a>
                                    <a href="https://www.facebook.com/share/1BHG4ZyuWg/" target='_blank'>
                                        <FaFacebookF className='text-3xl hover:text-primary duration-300' />
                                    </a>
                                    <a href="https://www.linkedin.com/in/mohamed-elmoataz-97576a2a4?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target='_blank'>
                                        <FaLinkedin className='text-3xl hover:text-primary duration-300' />
                                    </a>
                                </div>

                            </div>
                        </div>
                    </div>




                </div>
            </div>
        </div>
    )
}

export default Footer