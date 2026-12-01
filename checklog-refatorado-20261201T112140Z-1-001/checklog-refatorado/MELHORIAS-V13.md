# CheckLog V13 — correção da validação do ponto

## Problema corrigido

Ao bater o ponto, a validação da sequência podia apresentar:

`Falha na validação da sequência: Permission denied`

## Causa

O sistema tentava ler toda a coleção `registros_ponto`. As regras do Firebase permitem que um colaborador consulte apenas os próprios registros usando um filtro pelo UID autenticado.

## Solução

- A validação agora consulta `registros_ponto` com `orderByChild('uid')` e `equalTo(uid)`.
- O UID usado é o da autenticação secundária feita no momento do registro.
- Foi adicionada proteção para impedir a validação sem usuário autenticado.
- A mensagem de diagnóstico foi atualizada para citar as regras V10.
- Foram adicionados testes para impedir que uma leitura geral seja reintroduzida.
