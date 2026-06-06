import {fazerLogin} from '../src/login.js';
import assert from 'node:assert';

describe('Função fazerLogin', function() {

    it('Deve realizar login com sucesso', function() {
        const resultado = fazerLogin(
            'joao@email.com',
            '123456'
        );

        assert.strictEqual(
            resultado,
            'Login realizado com sucesso'
        );
    });

    it('Deve informar credencial expirada', function() {
        assert.throws(
            () => {
                fazerLogin(
                    'maria@email.com',
                    'abcdef'
                );
            },
            {
                message: 'Renove suas credenciais'
            }
        );
    });

    it('Deve informar usuário não encontrado', function() {
        assert.throws(
            () => {
                fazerLogin(
                    'inexistente@email.com',
                    '123456'
                );
            },
            {
                message: 'Usuário não encontrado'
            }
        );
    });

    it('Deve informar senha incorreta', function() {
        assert.throws(
            () => {
                fazerLogin(
                    'joao@email.com',
                    'senhaErrada'
                );
            },
            {
                message: 'Senha incorreta'
            }
        );
    });

});