async function createUser(userData: {
    name: string;
    email: string;
    password: string;
    phone: string;
    address: string;
    cpf: string;
}) {
    try {
        const response = await fetch('/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Erro ao criar usuário');
        }

        return data;
    } catch (error) {
        throw error;
    }
}
