const bcrypt = require('bcryptjs');

exports.getCurrentUser = (req, res) => {
    const { userId, firstname, lastname, email, role, level } = req.user;

    if (!userId)
        return res.status(404).json({ error: 'Utilisateur non trouvé' });

    res.json({ userId, firstname, lastname, email, role, level });
};

exports.getUserById = async (req, res) => {
    const { userId } = req.params;

    if (!userId) {
        return res.status(400).json({ error: 'ID utilisateur manquant' });
    }

    try {
        const user = await userService.getUserById(userId);

        if (!user) {
            return res.status(404).json({ error: 'Utilisateur non trouvé' });
        }

        res.json(user);
    } catch (error) {
        console.error('Erreur lors de la récupération du user:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAllUsers();
        res.json(users);
    } catch (error) {
        console.error(
            'Erreur lors de la récupération des utilisateurs:',
            error
        );
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

exports.createUser = async (req, res) => {
    const { firstname, lastname, email, password, roleId } = req.body;

    if (!firstname || !lastname || !email || !password || !roleId) {
        return res.status(400).json({ error: 'Tous les champs sont requis' });
    }

    try {
        const existingUser = await userService.getUserByEmail(email);
        if (existingUser) {
            return res.status(400).json({ error: 'Email déjà utilisé' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userId = await userService.createUser(
            firstname,
            lastname,
            email,
            hashedPassword,
            roleId
        );

        res.status(201).json({
            message: 'Utilisateur créé avec succès',
            userId,
        });
    } catch (error) {
        console.error('Erreur lors de la création du user:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

exports.updateUserById = async (req, res) => {
    const { userId } = req.params;
    const { firstname, lastname, email, password, roleId } = req.body;

    if (!userId) {
        return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    try {
        let hashedPassword = null;
        if (password) {
            hashedPassword = await bcrypt.hash(password, 10);
        }

        const updatedUser = await userService.updateUserById(
            userId,
            firstname,
            lastname,
            email,
            hashedPassword,
            roleId
        );

        if (!updatedUser) {
            return res
                .status(400)
                .json({ error: 'Échec de la mise à jour du user' });
        }

        res.json({ message: 'Utilisateur mis à jour avec succès' });
    } catch (error) {
        console.error('Erreur lors de la mise à jour du user:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};

exports.deleteUserById = async (req, res) => {
    const { userId } = req.params;

    if (!userId) {
        return res.status(400).json({ error: 'ID utilisateur manquant' });
    }

    try {
        const result = await userService.deleteUserById(userId);

        if (!result) {
            return res.status(404).json({ error: 'Utilisateur non trouvé' });
        }

        res.json({ message: 'Utilisateur supprimé avec succès' });
    } catch (error) {
        console.error('Erreur lors de la suppression du user:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
};
