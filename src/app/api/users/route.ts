import prisma from "@/prisma";


export async function GET() {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            address: true,
            cpf: true
        }
    });
    return new Response(JSON.stringify(users), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}
export async function POST(request: Request) {
    const { name, email, password, phone, address, cpf } = await request.json();
    if (!name || !email || !password || !phone || !address || !cpf) {
        return new Response(JSON.stringify({ message: 'Todos os campos são Obrigatórios' }), {
            status: 400,
        });
    }
    const userExists = await prisma.user.findUnique({
        where: {
            email: email,
            cpf: cpf
        }
    });

    if (userExists) {
        return new Response(JSON.stringify({ message: 'Usuário já cadastrado' }), {
            status: 409,
        });
    }


    const newUser = await prisma.user.create({
        data: {
            name,
            email,
            password,
            phone,
            address,
            cpf
        }
    });
    return new Response(JSON.stringify(newUser), {
        status: 201,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}


export async function DELETE(request: Request) {
    const { id } = await request.json();

    const user = await prisma.user.findUnique({
        where: {
            id: id
        }
    });

    if (!user) {
        return new Response(JSON.stringify({ message: 'Usuário não encontrado' }), {
            status: 404,
        });
    }
    await prisma.user.delete({
        where: {
            id: id
        }
    });
    return new Response(JSON.stringify({ message: 'Usuário deletado com sucesso' }), {
        status: 200,
    });
}

export async function PUT(request: Request) {
    const {id, name, address, phone} = await request.json();
    if (!id) {
        return new Response(JSON.stringify({ message: 'ID é obrigatório' }), {
            status: 400,
        });
    }
    if (!name && !address && !phone) {
        return new Response(JSON.stringify({ message: 'Pelo menos um campo deve ser atualizado' }), {
            status: 400,
        });
    }
    const user = await prisma.user.findUnique({
        where: {
            id: id
        }
    });
    if (!user) {
        return new Response(JSON.stringify({ message: 'Usuário não encontrado' }), {
            status: 404,
        });
    }

    const updatedUser = await prisma.user.update({
        where: {
            id: id
        },
        data: {
            name: name ?? user.name,
            address: address ?? user.address,
            phone: phone ?? user.phone
        }
    });
    return new Response(JSON.stringify(updatedUser), {
        status: 200,
        headers: {
            'Content-Type': 'application/json'
        }
    });
}