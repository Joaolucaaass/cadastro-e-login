import React from 'react'

function App() {
  return (
    <div className="login-container">
      <h1>CADASTRO</h1>

      <label>NOME:</label>
      <input type="text" placeholder="Digite seu nome" />

      <label>E-MAIL:</label>
      <input type="email" placeholder="Digite seu e-mail" />

      <label>CPF:</label>
      <input type="text" placeholder="Digite seu CPF" />

      <div className="double">
        <div>
          <label>USUÁRIO:</label>
          <input type="text" placeholder="Usuário" />
        </div>
        <div>
          <label>SENHA:</label>
          <input type="password" placeholder="Senha" />
        </div>
      </div>

      <button>CADASTRAR</button>

      <p>LOGAR COM</p>
      <div className="social">
        <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" />
        <img src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png" alt="Google" />
        <img src="src/img/Apple_icon-icons.com_68994.png" alt="Apple" />
      </div>

      <small>
        JÁ TEM CONTA? <a href="/login.html">Logar</a>
      </small>
    </div>
  )
}

export default App
