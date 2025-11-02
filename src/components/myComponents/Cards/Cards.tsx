import React from 'react'
import { TabsBtn } from './tabBtn/TabBtn'
import { ProductCard } from './card/card'
import { Product } from "./card/card"
const products: Product[] = [
    {
        id: '1',
        name: 'Margarita Pizza',
        description: 'This is a very tasty pizza',
        price: 500,
    },
    {
        id: '2',
        name: 'Margarita Pizza',
        description: 'This is a very tasty pizza',
        price: 500,
    },
    {
        id: '3',
        name: 'Margarita Pizza',
        description: 'This is a very tasty pizza',
        price: 500,
    },
    {
        id: '4',
        name: 'Margarita Pizza',
        description: 'This is a very tasty pizza',
        price: 500,
    },
    {
        id: '5',
        name: 'Margarita Pizza',
        description: 'This is a very tasty pizza',
        price: 500,
    },
    {
        id: '6',
        name: 'Margarita Pizza',
        description: 'This is a very tasty pizza',
        price: 500,
    },
    {
        id: '7',
        name: 'Margarita Pizza',
        description: 'This is a very tasty pizza',
        price: 500,
    },
    {
        id: '8',
        name: 'Margarita Pizza',
        description: 'This is a very tasty pizza',
        price: 500,
    },
];

const Cards = () => {

    return (
        <section className='bg-gray-50'>
            <div className='max-w-my-width mx-auto py-10 xl:px-0 px-5'>
                <div >
                    <TabsBtn />
                </div>
                <div className='flex flex-wrap justify-center gap-x-6'>
                    {
                        products.map((item) => (
                            <ProductCard key={item.id}
                                id={item.id}
                                name={item.name}
                                description={item.description}
                                price={item.price}
                            />
                        ))
                    }
                </div>
            </div>
        </section>
    )
}

export default Cards