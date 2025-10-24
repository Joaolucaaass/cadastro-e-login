import React from 'react'

function App() {
  return (
    <div className="login-container">
      <h1>LOGIN</h1>

      <label>USUÁRIO:</label>
      <input type="text" placeholder="Digite seu usuário" />

      <label>SENHA:</label>
      <input type="password" placeholder="Digite sua senha" />

      <div className="options">
        <label>
          <input type="checkbox" /> Manter conectado
        </label>
        <a href="#">Esqueceu a senha?</a>
      </div>

      <button>ENTRAR</button>

      <p>LOGAR COM</p>
      <div className="social">
        <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" />
        <img src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png" alt="Google" />
        <img src="src/img/Apple_icon-icons.com_68994.png" alt="Apple" />
      </div>

      <small>
        NÃO TEM CONTA? <a href="/cadastro.html">Inscrever-se</a>
      </small>
    </div>
  )
}

export default App

