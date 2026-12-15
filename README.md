# RDO Contratadas

Cópia do app **Inspeção Estrutural** (versão sem IA) que vai virar o **relatório diário de obra (RDO) das contratadas**, com aprovação pela empresa principal. Por enquanto, ela funciona igual ao app de inspeção; as telas do RDO entram nas próximas versões.

**Abrir:** https://lauraduarte1007-sys.github.io/RDO-Contratadas/

- Os apps [Inspeção Estrutural](https://lauraduarte1007-sys.github.io/Inspecao-campo/) e [Inspeção IA](https://lauraduarte1007-sys.github.io/Inspe-o-campo-IA/) não são alterados por esta cópia.
- Os dados ficam separados: coleções `rdo_` no mesmo projeto Firebase (`rdo_users`, `rdo_docs`, `rdo_fotos`, `rdo_config` e `rdo_contas`), login próprio, banco local próprio no aparelho e cache próprio para o modo sem internet.
- Para entrar, use a mesma matrícula e senha do app principal, ou crie um cadastro. A primeira pessoa a entrar vira administradora desta cópia e libera as demais em *Usuários e acessos*.
- Na primeira entrada, o administrador envia o modelo do relatório (.xlsx), como no app principal. O modelo fica no banco, só para logins ativos, e não vai para este repositório.

## Antes do primeiro uso: regras do Firebase

O arquivo `firestore.rules` deste repositório traz as regras dos três apps: o principal, a cópia com IA (prefixo `ia_`) e esta cópia (prefixo `rdo_`). As regras dos dois primeiros continuam as mesmas.

1. Abra o Firebase do projeto **inspecao-campo** e vá em *Firestore Database* → *Regras*.
2. Apague o texto que está lá e cole o arquivo `firestore.rules` **inteiro**.
3. Clique em *Publicar*.

Sem esse passo, o login nesta cópia dá erro de permissão.

## Servidor da TI

A pasta `servidor-ti` é o mesmo servidor do app principal, para quem quiser hospedar o app fora do GitHub e do Firebase. As instruções estão no LEIA-ME dessa pasta.
