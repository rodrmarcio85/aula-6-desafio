const usuarios = [
    {
        id: 1,
        nome: 'João Silva',
        email: 'joao@email.com',
        senha: '123456',
        expirado: false
    },
    {
        id: 2,
        nome: 'Maria Souza',
        email: 'maria@email.com',
        senha: 'abcdef',
        expirado: true
    },
    {
        id: 3,
        nome: 'Pedro Santos',
        email: 'pedro@email.com',
        senha: '987654',
        expirado: false
    }
];

export function fazerLogin(email, senha) {
    const usuario = usuarios.find(usuario => usuario.email == email);

    if (!usuario) {
        throw new Error('Usuário não encontrado');
    }

    if (usuario.senha !== senha) {
        throw new Error('Senha incorreta');
    }

    if (usuario.expirado) {
        throw new Error('Renove suas credenciais');
    }

    return 'Login realizado com sucesso';
}