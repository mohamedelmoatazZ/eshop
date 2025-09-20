import React from 'react'
import Button from '../Shared/Button'

const ProductsCard = ({ data }) => {
    return (
        <div className='mb-10'>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 place-items-center'>
                {/* Card Section */}
                {
                    data.map((data) =>
                    (
                        <div key={data.id}
                            data-aos="fade-up"
                            data-aos-delay={data.aosDelay}
                            className='group'>
                            <div
                                className='relative'

                            >
                                <img src={data.img} alt='Image1_Products' className='h-[180px] w-[260px] object-cover rounded-md' />

                                {/* Hover Button */}
                                <div className='absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-full h-full text-center hidden group-hover:flex group-hover:backdrop-blur-sm justify-center items-center duration-200 '>
                                    <Button
                                        text={"Add to cart"}
                                        bgColor={"bg-primary"}
                                        textColor={"text-white"}
                                    />
                                </div>

                            </div>
                            <div className='leading-7'>
                                <h2 className='font-semibold'>{data.title}</h2>
                                <h2 className='font-bold'>${data.price}</h2>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default ProductsCard