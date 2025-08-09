const firebaseConfig = {
  apiKey: 'AIzaSyDDifXDITbuAeEUDdcgiz8cS2hpoBlDIUM',
  authDomain: 'datos-de-formulario-e7f7d.firebaseapp.com',
  projectId: 'datos-de-formulario-e7f7d',
  storageBucket: 'datos-de-formulario-e7f7d.firebasestorage.app',
  messagingSenderId: '353287441633',
  appId: '1:353287441633:web:2a6ca3b7d0e0d8d35afba0',
  measurementId: 'G-RH9LBKLD8P',
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
const db = firebase.firestore();

document.getElementById('formulario').addEventListener('submit', (event) => {
  event.preventDefault();

  // Validar campo nombre
  let entradaNombre = document.getElementById('name');
  let errorNombre = document.getElementById('nameError');

  if (entradaNombre.value.trim() === '') {
    errorNombre.textContent = 'Por favor, introduci tu nombre.';
    errorNombre.classList.add('error-message');
  } else {
    errorNombre.textContent = '';
    errorNombre.classList.remove('error-message');
  }

  // validar correo electrónico
  let emailEntrada = document.getElementById('email');
  let emailError = document.getElementById('emailError');
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailEntrada.value)) {
    emailError.textContent = 'Por favor, introduzca un correo electrónico válido.';
    emailError.classList.add('error-message');
  } else {
    emailError.textContent = '';
    emailError.classList.remove('error-message');
  }

  // validar la contraseña
  const contrasenaEntrada = document.getElementById('password');
  const contrasenaError = document.getElementById('passwordError');
  const contrasenaPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&]{8,15}$/;
  if (!contrasenaPattern.test(contrasenaEntrada.value)) {
    contrasenaError.textContent = 'La contraseña debe tener al menos 8 caracteres, incluyendo al menos una letra mayúscula y minúsculas, números y un carácter especial.';
    contrasenaError.classList.add('error-message');
  } else {
    contrasenaError.textContent = '';
    contrasenaError.classList.remove('error-message');
  }

  //Si todos los campos están llenos, enviar el formulario
  if (!errorNombre.textContent && !emailError.textContent && !contrasenaError.textContent) {
    // Backend que reciba la información del formulario

    db.collection('users')
      .add({
        nombre: entradaNombre.value,
        email: emailEntrada.value,
        password: contrasenaEntrada.value,
      })
      .then((docRef) => {
        alert('El formulario se he enviado con éxito', docRef.id);
        document.getElementById('formulario').reset();
      })
      .catch((error) => {
        alert(error);
      });
  }
});
