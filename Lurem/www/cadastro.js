// ====================================================================
// CONFIGURAÇÃO
// ====================================================================

const STORAGE_KEY = 'usuarios_lurem';
// Usando 'Tela_incial' para ser fiel ao seu HTML.
const CAMINHO_TELA_INICIAL = 'Tela_incial/index_web.html'; 

// ====================================================================
// FUNÇÕES DE MANIPULAÇÃO DO LOCALSTORAGE
// ====================================================================

function getUsuarios() {
    const usuariosJSON = localStorage.getItem(STORAGE_KEY);
    return usuariosJSON ? JSON.parse(usuariosJSON) : [];
}

/**
 * Salva um novo usuário no localStorage, verificando duplicidade de e-mail.
 */
function salvarUsuario(novoUsuario) {
    let listaUsuarios = getUsuarios();
    const emailExiste = listaUsuarios.some(user => user.emails === novoUsuario.emails);

    if (emailExiste) {
        alert("Erro: Este e-mail já está cadastrado localmente!");
        return false;
    }

    listaUsuarios.push(novoUsuario);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listaUsuarios));
    return true;
}

// ====================================================================
// FUNÇÃO DE CADASTRO (Ajustada para ser mais robusta)
// ====================================================================

function cadastrarUsuario() {
    // 1. PRIMEIRA VERIFICAÇÃO DE TESTE (Veja se esta mensagem aparece no console!)
    console.log("Tentativa de Cadastro iniciada.");
    
    // Obtendo os valores dos campos
    const nome = document.getElementById('nome').value;
    const sobrenome = document.getElementById('sobrenome').value;
    const email = document.getElementById('email').value; 
    const telefone = document.getElementById('telefone').value;
    const senha = document.getElementById('senha').value; 

    // 2. Validação simples dos campos (caso algum esteja vazio)
    if (!nome || !sobrenome || !email || !telefone || !senha) {
         alert("Por favor, preencha todos os campos obrigatórios.");
         console.error("Cadastro falhou: Campos vazios.");
         return;
    }
    
    const dadosUsuario = {
        nomes: nome,
        sobrenomes: sobrenome,
        emails: email,
        telefones: telefone,
        senhas: senha,
        ids: Date.now()
    };

    const salvoComSucesso = salvarUsuario(dadosUsuario);

    if (salvoComSucesso) {
        alert("Cadastro realizado com sucesso! Redirecionando para a Tela Inicial.");
        // Removendo o reset() para garantir o redirecionamento imediato
        window.location.href = CAMINHO_TELA_INICIAL;
    }
}


// ====================================================================
// FUNÇÃO DE LOGIN 
// ====================================================================

function logar() {
    // Obtendo os valores dos campos
    const emailDigitado = document.getElementById('email').value; 
    const senhaDigitada = document.getElementById('senha').value;

    const ADMIN_EMAIL = 'admin@adm.com';
    const ADMIN_SENHA = 'adm12345';

    // 1. Verifica o login de Administrador
    if (emailDigitado === ADMIN_EMAIL && senhaDigitada === ADMIN_SENHA) {
        alert('Bem vindo ADM (Conta de Teste)');
        window.location.href = CAMINHO_TELA_INICIAL;
        return;
    }

    // 2. Verifica os usuários cadastrados no localStorage
    const listaUsuarios = getUsuarios();
    const usuarioLogado = listaUsuarios.find(user =>
        user.emails === emailDigitado && user.senhas === senhaDigitada
    );

    // 3. Resultado
    if (usuarioLogado) {
        alert(`Login realizado com sucesso! Bem-vindo(a), ${usuarioLogado.nomes}!`);
        localStorage.setItem('usuarioLogado', JSON.stringify({ email: usuarioLogado.emails, nome: usuarioLogado.nomes }));
        window.location.href = CAMINHO_TELA_INICIAL;
    }else if(emailDigitado === "adm@adm.com",senhaDigitada === "12345678"){
        window.location.href = CAMINHO_TELA_INICIAL;

    }
     else {
        alert('❌ Cadastro não existe ou E-mail/Senha inválidos.');
    }
}


// ====================================================================
// INICIALIZAÇÃO E LISTENERS (Garante que o ENTER funcione no formulário)
// ====================================================================

document.addEventListener('DOMContentLoaded', () => {

    // Listener para o Formulário de CADASTRO (Permite que ENTER funcione)
    const formCadastro = document.getElementById('formCadastro');

    if (formCadastro) {
        formCadastro.addEventListener('submit', function(event) {
            event.preventDefault(); // Impede o envio padrão do formulário
            cadastrarUsuario(); // Chama a função de cadastro
        });
    }
    
    // Listener para o Formulário de LOGIN (Permite que ENTER funcione)
    const formLogin = document.getElementById('logar');

    if (formLogin) {
        formLogin.addEventListener('submit', function(event) {
            event.preventDefault(); 
            logar(); // Chama a função de login
        });
    }
});
    