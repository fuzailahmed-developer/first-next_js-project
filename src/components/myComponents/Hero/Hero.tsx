import { Button } from '@/components/ui/button'
import Image from 'next/image'
import React from 'react'
import pizzaImg from "@/assets/pizza-main.png"
const Hero = () => {
    return (
        <section>
            <div className='flex max-w-my-width mx-auto sm:pl-10 sm:py-10 p-5 lg:flex-row flex-col-reverse gap-y-6 xl:pr-10'>
                <div className='basis-[59%] flex flex-col gap-y-4 justify-center'>
                    <h1 className='xl:text-6xl sm:text-5xl text-3xl  b500:text-4xl font-black'>
                        Super Delicious Pizza in <br  className='sm:block hidden'/>
                        <span className='text-primary'>Only 45 Minutes!</span>
                    </h1>
                    <p className='text-zinc-700'>Enjoy a Free Meal if Your Order Takes More <br className='sm:block hidden'/>
                        Than 45 Minutes!</p>
                    <Button className='rounded-xl mt-4 self-start'>
                        Cart Your Pizza Now
                    </Button>
                </div>
                <div className='basis-[41%] h-[500px]  flex lg:justify-end justify-center items-start'>
                    <Image
                        src={pizzaImg}
                        width={400}
                        height={400}
                        alt='img'
                    />
                </div>
            </div>
        </section>
    )
}

export default Hero