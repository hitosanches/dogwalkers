import Link from 'next/link'
import WalkerCard from '../components/walkerCard'

export default function Home() {
    return (
        <div className="flex-col main-cointainer">
            <div className='flex justify-center inner-container'>
                <div className='justify-center content-container'>
                    <div className='flex-col justify-center mb-20 mt-25 text-2xl font-bold text-center title-container'>
                        <h1>Chame um "Walker" para passear com seu pet, levá-lo ao veterinário, exercita-lo e deixar ele pronto para um descanso.</h1>
                        <h1> Tudo isso enquanto você acompanha tudo pelo mapa todo o seu trajeto</h1>
                        <div className=' mb-20 mt-15 exemple-images-container'>
                            <a className='font-light'>imagens de exemplo</a>
                        </div>
                    </div>
                                        <div className='mt-20 w-full justify-center content-how-it-works-container'>
                        <div className='flex-col justify-center text-center items-center font-bold title-how-it-works-container'>
                            <h1>O que você pode solicitar?</h1>
                            <h2 className='font-normal text-base mt-12'>Por exemplo você pode:</h2>
                        </div>
                        <div className='grid grid-cols-4 gap-6 justify-center text-center items-center mt-12 mb-12 how-it-works-cards-container'>
                            <div className='flex flex-col justify-center text-center items-center font-bold how-it-works-card'>
                                <div className='w-full justify-center text-center items-center flex flex-col'>
                                    <div className='border-2 flex flex-col justify-center  rounded-2xl items-center text-center p-2'>
                                        <div className='flex justify-center items-center border-2 w-4 how-it-works-card-image-1'>
                                            <h1>1</h1>
                                        </div>
                                        <h3>1. Chame um Walker para passear com seu pet</h3>
                                    </div>
                                </div>
                            </div>
                            <div className='flex flex-col justify-center text-center items-center font-bold how-it-works-card'>
                                <div className='w-full justify-center text-center items-center flex flex-col'>
                                    <div className='border-2 flex flex-col justify-center  rounded-2xl items-center text-center p-2'>
                                        <div className='flex justify-center items-center border-2 w-4 how-it-works-card-image-2'>
                                            <h1>2</h1>
                                        </div>
                                        <h3>2. Solicitar ida ao Veterinário</h3>
                                    </div>
                                </div>
                            </div>
                            <div className='flex flex-col justify-center text-center items-center font-bold how-it-works-card'>
                                <div className='w-full justify-center text-center items-center flex flex-col'>
                                    <div className='border-2 flex flex-col justify-center  rounded-2xl items-center text-center p-2'>
                                        <div className='flex justify-center items-center border-2 w-4 how-it-works-card-image-3'>
                                            <h1>3</h1>
                                        </div>
                                        <h3>3. Corridinha para exercitar</h3>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className='w-full justify-center text-center items-center flex flex-col'>
                                    <div className='border-2 flex flex-col justify-center  rounded-2xl items-center text-center p-2'>
                                        <div className='flex justify-center items-center border-2 w-4 how-it-works-card-image-4'>
                                            <h1>4</h1>
                                        </div>
                                        <h3>4. Passeio no parque</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className='flex-col justify-center text-center items-center font-bold title-partners-coontainer'>
                            <h1>Veja nossos parceiros:</h1>
                        </div>
                        <div className='grid grid-cols-4 gap-6 justify-center text-center items-center cards-container'>
                            <WalkerCard />
                            <WalkerCard />
                            <WalkerCard />
                            <WalkerCard />
                            <WalkerCard />
                            <WalkerCard />
                            <WalkerCard />
                            <WalkerCard />
                        </div>
                    </div>

                        <div className='flex items-center w-full justify-center mt-12'>
                            <div className='flex flex-col justify-center text-center items-center font-bold title-join-us-main-container gap-3.5'>
                                <h1>junte-se a nós:</h1>
                                <div className='border-2 rounded-24px w-28 justify-center text-center items-center font-bold title-join-us-container cursor-pointer hover:bg-yellow-500 hover:text-white hover:border-yellow-500'>
                                    <Link href="/login"><button className='cursor-pointer'>Bora Passear!</button></Link>
                                </div>
                            </div>
                        </div>
                </div>
            </div>
        </div>
    );
}