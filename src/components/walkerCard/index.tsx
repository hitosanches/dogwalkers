import Image from 'next/image'
export default function walkerCard() {
    return(
        <div className="border-2 border-black m-2 p-3 rounded-lg w-96 h-48">
            <div className="w-full h-full flex flex-col justify-between">
                <div className="flex flex-row justify-between w-full">
                    <div className="w-half flex-col">
                        <h1 className="font-bold text-lg">Nome do Walker</h1>
                        <h2 className="font-light text-sm mb-4 mt-4">Descrição do Walker</h2>
                    </div>
                    <div className="w-12 justify-end text-center align-center">
                        <Image
                            src="/person.png"
                            alt="Picture of the author"
                            width={80}
                            height={80}
                        />
                    </div>  
                </div>
                <div className="align-bottom justify-end flex">
                    <h2 className="font-light text-sm">Avaliação: 4.5</h2>
                </div>
            </div>
        </div>
    )
}