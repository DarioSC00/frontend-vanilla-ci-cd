const form = document.getElementById('contactForm');
const output = document.getElementById('output');
const status = document.getElementById('status');

function log(...args){
  const time = new Date().toLocaleTimeString();
  output.textContent = `[${time}] ` + args.map(a => typeof a === 'object' ? JSON.stringify(a,null,2) : String(a)).join(' ');
}

form.addEventListener('submit', async (e) =>{
  e.preventDefault();
  status.textContent = 'Enviando...';

  const data = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim(),
  };

  log('Preparando payload', data);

  try{
    // Simulación: latencia y respuesta
    await new Promise(r=>setTimeout(r,700));
    const body = { received: data, note: 'simulated' };
    log('Respuesta recibida', body);
    status.textContent = 'Envío completado ✔️';
  }catch(err){
    console.error(err);
    log('Error durante envío', String(err));
    status.textContent = 'Error durante el envío';
  }
});
