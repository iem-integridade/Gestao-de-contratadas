# IEM - Integridade Estrutural

App de RDO das parceiras (repositório iem-integridade/Gestao-de-contratadas).


Relatório diário de obra (RDO) das parceiras, com aprovação pela empresa principal. Funciona no celular e no computador, também sem internet.

**Abrir:** https://iem-integridade.github.io/Gestao-de-contratadas/

## Como funciona

- **Empresa principal** (entra com a matrícula): cadastra as parceiras e os contratos, libera o acesso do pessoal das parceiras, vê os RDOs enviados, comenta, aprova ou devolve para correção.
- **Parceiras** (entram com o e-mail): preenchem o RDO do dia e enviam para aprovação. Cada parceira vê só os próprios RDOs.
- **No RDO:** dia, turno e condições do tempo (manhã, tarde e noite); efetivo de mão de obra indireta (MOI) e direta (MOD) e equipamentos, com previsto e real; 01 - descrição das atividades; 02 - comentários da empresa principal; 03 - ocorrências; até 10 fotos de evidência com legenda. Dias decorridos, restantes e de atraso saem do contrato.
- **Cadastro do efetivo (parceiras):** a parceira cadastra o pessoal dela, com nome, matrícula (obrigatória), função, mão de obra direta (MOD) ou indireta (MOI) e crachá NFC. Dá para colar a lista do Excel (nome, função, MOD/MOI e matrícula, uma pessoa por linha; linhas sem matrícula ficam de fora) e desativar quem saiu sem perder o histórico. A empresa principal vê o cadastro de cada parceira, só para leitura, em Parceiras e contratos.
- **Presença no RDO:** na aba Efetivo, “Marcar quem veio” abre a lista do pessoal; cada pessoa marcada soma 1 na função dela. O que é digitado à mão (+ e −) fica separado, para não contar ninguém duas vezes. “Repetir o efetivo do RDO anterior” traz as mesmas pessoas e as mesmas quantidades.
- **Crachás por NFC:** “Ler crachás” marca a presença de quem aproxima o crachá do celular. Funciona no Chrome do Android com o NFC ligado (o iPhone não deixa sites lerem NFC). O crachá é reconhecido pelo número de série ligado à pessoa no cadastro do efetivo, ou pelo texto gravado nele (por exemplo “Nome; Função”, ou JSON com `nome` e `funcao`); um crachá desconhecido é cadastrado na primeira leitura. Alguns crachás de controle de acesso não são lidos pelo navegador: vale testar com um.
- **Situações:** rascunho → aguardando aprovação → aprovado. Se a empresa principal devolver, o RDO volta para a parceira com o comentário, ela corrige e reenvia. O RDO enviado fica travado para a parceira; o aprovado fica travado para todos, e só um administrador pode reabrir.
- **Assinaturas:** ao enviar, entram o nome, o e-mail e a data de quem enviou (parceira); ao aprovar, o nome, a matrícula e a data de quem aprovou (empresa principal).
- **PDF:** no layout do relatório diário de obra, com cabeçalho e rodapé em todas as folhas, efetivo, equipamentos, as seções 01, 02 e 03, assinaturas e uma folha por foto de evidência.

- **Planejamento de ordens (empresa principal):** semana, Gantt e ordens em aberto por parceira e contrato. Cada ordem tem OS, descrição, área, parceira, contrato, datas previstas, situação, prioridade e efetivo previsto; o realizado vem dos RDOs enviados com a mesma OS.
- **Ordens para as parceiras:** cada parceira vê as ordens dela, de planejada até concluída (as canceladas não aparecem), em “Ordens”, no computador e no celular.
- **Anexos da ordem:** a empresa principal e a parceira da ordem anexam a APR e o PDF da OS (PDF ou foto, até 10 MB). Os arquivos ficam em pedaços em `rdo_fotos`. A parceira só remove os anexos que ela mesma colocou.

## Antes do primeiro uso: Firebase (projeto inspecao-campo)

1. **Regras:** em *Firestore Database* → *Regras*, apague o texto que está lá, cole o arquivo `firestore.rules` deste repositório **inteiro** e clique em *Publicar*. Ele traz as regras dos três apps (Inspeção Estrutural, Inspeção IA e RDO); as dos dois primeiros continuam as mesmas.
2. **Índice das parceiras:** em *Firestore Database* → *Índices* → *Composto*, clique em *Criar índice*: coleção `rdo_docs`; campos `ct` (Crescente) e `ts` (Crescente); escopo *Coleção*. O índice leva alguns minutos para ficar pronto. Sem ele, o app das parceiras avisa que falta o índice. O arquivo `firestore.indexes.json` tem o mesmo índice, para quem usa a linha de comando do Firebase.
3. **E-mail de senha nova:** o “Esqueci a senha” das parceiras usa o e-mail padrão do Firebase (*Authentication* → *Modelos*). Não precisa configurar nada.

## Primeiro acesso

1. A primeira pessoa a entrar com matrícula vira administradora. Quem já usa o app de inspeção entra com a mesma matrícula e senha.
2. Em **Parceiras e contratos**: o nome da empresa principal (vai para o PDF), as parceiras (com logotipo) e os contratos, com os dados do cabeçalho do RDO e as listas de funções (MOI e MOD) e de equipamentos. As listas aceitam uma linha por item e a quantidade prevista depois de um ponto e vírgula; dá para colar do Excel.
3. O pessoal de cada parceira cria o cadastro com o e-mail. Em **Usuários e acessos**, o administrador escolhe a parceira da pessoa e libera.

## Dados

O cadastro do efetivo guarda nome, função, matrícula e número do crachá de cada pessoa; só a própria parceira e a empresa principal veem.

Os dados ficam no mesmo projeto Firebase dos apps de inspeção, em coleções separadas (`rdo_users`, `rdo_docs`, `rdo_fotos`, `rdo_config` e `rdo_contas`). No aparelho, o app tem banco local e cache próprios. Os apps [Inspeção Estrutural](https://lauraduarte1007-sys.github.io/Inspecao-campo/) e [Inspeção IA](https://lauraduarte1007-sys.github.io/Inspe-o-campo-IA/) não são alterados por este app.
