const app = document.querySelector('#app')

if (app) {
  app.innerHTML = `
    <div style="
      min-height: 100vh;
      background: black;
      color: white;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      font-family: Arial;
    ">
      <h1>EDC Festival Passport Beta</h1>
      <p>Kinetic Journey 2026</p>
    </div>
  `
}
