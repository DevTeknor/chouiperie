exports.createPost = async (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.userId;
  // const userId = 1;

  if (!title || !content) {
    return res.status(400).json({ error: 'Titre et contenu sont requis' });
  }

  try {
    const postId = await createPost(title, content, userId);
    res.status(201).json({ message: 'Post créé OK, id :', postId });
  } catch (error) {
    console.error('Erreur createPost:', error);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
}

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } catch (error) {
    console.error('Erreur getAllPosts:', error);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
}

exports.getPostById = async (req, res) => {
  const postId = req.params.id;

  try {
    const post = await getPostById(postId);
    if (!post) {
      return res.status(404).json({ error: 'Post non trouvé' });
    }
    res.json(post);
  } catch (error) {
    console.error('Erreur getPostById:', error);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
}

exports.updatePostById = async (req, res) => {
  const postId = req.params.id;
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Titre et contenu sont requis' });
  }

  try {
    const affectedRows = await updatePostById(postId, title, content);
    if (affectedRows === 0) {
      return res.status(404).json({ error: 'Post non trouvé' });
    }
    res.json({ message: 'Post mis à jour avec succès' });
  } catch (error) {
    console.error('Erreur updatePost:', error);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
}

exports.deletePostById = async (req, res) => {
  const postId = req.params.id;

  try {
    const result = await deletePostById(postId);
    if (!result) {
      return res.status(404).json({ error: 'Post non trouvé' });
    }
    res.json({ message: 'Post supprimé avec succès' });
  } catch (error) {
    console.error('Erreur deletePost:', error);
    res.status(500).json({ error: 'Erreur interne du serveur' });
  }
}