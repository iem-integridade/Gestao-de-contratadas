/* Configuração do app RDO Contratadas (cópia do app de inspeção, sem IA, para o RDO das contratadas).
   Dados separados dos outros apps: coleções rdo_ no mesmo projeto Firebase, login próprio e banco local próprio no aparelho.
   backend: 'firebase' (Google Firebase), 'api' (servidor da TI) ou 'local' (sem login; dados só no aparelho).
   A configuração do Firebase abaixo não é senha: ela só identifica o projeto. Quem protege os dados
   são o login e as regras de segurança (firestore.rules). */
window.INSP_CONFIG = {
  backend: 'firebase',
  firebase: {
    apiKey: 'AIzaSyCA2dL3ulds4MkM3LO28y3XruLN0AeVV0s',
    authDomain: 'inspecao-campo.firebaseapp.com',
    projectId: 'inspecao-campo',
    storageBucket: 'inspecao-campo.firebasestorage.app',
    messagingSenderId: '1087829727736',
    appId: '1:1087829727736:web:f9847832eb8d0c99f99e0d',
    prefixo: 'rdo_',   // coleções rdo_users, rdo_docs... (separadas do app principal e da cópia com IA)
    app: 'rdo'
  },
  api: { url: '' }   // servidor da TI, por exemplo 'https://inspecao.suaempresa.com.br/api' (com backend: 'api')
};
