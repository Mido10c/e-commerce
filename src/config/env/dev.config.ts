export default () => ({
  port: process.env.PORT,
  db: {
    url: process.env.DB_URL,
    userName: process.env.DB_USER_NAME,
    password: process.env.DB_PASSWORD,
  },
  access: {
    jwt_secret: process.env.JWT_SECRET,
  },
  google: {
    client_id: process.env.GOOGLE_CLIENT_ID,
  },
});
