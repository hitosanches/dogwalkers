'use client'

import { useEffect, useState } from 'react';
import { getUser } from '../../services/users/getUser';
import Link from 'next/link';

interface User {
    email: string;
    name: string;
    phone?: string;
    address?: string;
    cpf?: string;
    password?: string;
}

export default function User() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

   useEffect(() => {
    async function loadUserData() {
        try {
            const users = await getUser(); // if getUser returns array
            const firstUser = Array.isArray(users) ? users[0] ?? null : users;
            setUser(firstUser);
        } catch (error) {
            console.error('Error loading user:', error);
        } finally {
            setLoading(false);
        }
    }

    loadUserData();
}, []);
 function maskPassword(pw?: string) {
        if (!pw) return '******';
        if (pw.length <= 2) return '*'.repeat(pw.length);
        const middleMaskLength = Math.min(4, pw.length - 2);
        return pw[0] + '*'.repeat(middleMaskLength) + pw[pw.length - 1];
    }

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!user) {
        return <div>Entre ou Crie sua conta <Link href={"/login"} >Aqui</Link></div>;
    }

    return(
    <div>
        <div className="flex flex-col usar-Data-container w-2xl h-auto mx-auto my-20 p-10 border border-gray-300 rounded-lg shadow-lg">
            <div className="flex flex-col justify-center text-center items-center gap-6">
                <div className='flex justify-left text-center items-center w-full h-fit gap-8'>
                    <h1 className="font-bold justify-left text-2xl w-full max-w-28 title-User">E-mail: </h1>
                    <div className='border-2 rounded-2xl justify-end w-full h-8 pl-2 text-left ml-0.5'>
                        <h1>{user?.email}</h1>
                    </div>
                </div>

                <div className='flex justify-left text-center items-center w-full h-fit gap-8'>
                    <h1 className="font-bold text-2xl w-full max-w-28 title-User">Nome: </h1>
                    <div className='border-2 rounded-2xl h-8 w-full pl-2 text-left ml-0.5'>
                        <h1>{user?.name}</h1>
                    </div>
                </div>

                <div className='flex justify-left text-center items-center w-full h-fit gap-8'>
                    <h1 className="font-bold text-2xl w-full max-w-28 title-User">Telefone: </h1>
                    <div className='border-2 rounded-2xl h-8 w-full pl-2 text-left ml-0.5'>
                        <h1>{user?.phone ?? 'Não informado'}</h1>
                    </div>
                </div>

                <div className='flex justify-left text-center items-center w-full h-fit gap-8'>
                    <h1 className="font-bold text-2xl w-full max-w-28 title-User">Endereço: </h1>
                    <div className='border-2 rounded-2xl h-8 w-full pl-2 text-left ml-0.5'>
                        <h1>{user?.address ?? 'Não informado'}</h1>
                    </div>
                </div>

                <div className='flex justify-left text-center items-center w-full h-fit gap-8'>
                    <h1 className="font-bold text-2xl w-full max-w-28 title-User">CPF: </h1>
                    <div className='border-2 rounded-2xl h-8 w-full pl-2 text-left ml-0.5'>
                        <h1>{user?.cpf ?? 'Não informado'}</h1>
                    </div>
                </div>

                <div className='flex justify-left text-center items-center w-full h-fit gap-8'>
                    <h1 className="font-bold text-2xl w-full max-w-28 title-User">Senha: </h1>
                    <div className='border-2 rounded-2xl h-8 w-full pl-2 text-left ml-0.5'>
                        <h1>{maskPassword(user?.password)}</h1>
                    </div>
                </div>
            </div>
        </div>
    </div>
);
}