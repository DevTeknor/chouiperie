"use strict";
const bcrypt = require('bcryptjs');
const password = 'root'; // mot de passe en clair
bcrypt.hash(password, 10).then((hash) => {
    console.log('Mot de passe hashé :', hash);
});
