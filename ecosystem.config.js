module.exports = {
  apps: [
    {
      name: 'chouiperie-backend',
      cwd: './backend',
      script: 'npm',
      args: 'start',
      env: {
        NODE_ENV: 'production',
        PORT: 5000,
        // Ensure other vars like DB credentials are in your .env or set here securely
        // PM2 will load .env file in the proper cwd if available
      },
    },
    {
      name: 'chouiperie-frontend',
      cwd: './frontend',
      script: 'npm',
      args: 'start',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
  ],
};
