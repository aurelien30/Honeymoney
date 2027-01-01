-- Lit le mot de passe dans l'environnement : rien de secret dans ce fichier.
\getenv app_password APP_DB_PASSWORD

-- Compte utilisé par le backend : il peut se connecter, sans être administrateur.
CREATE ROLE honeymoney_app LOGIN PASSWORD :'app_password';
GRANT CONNECT ON DATABASE honeymoney TO honeymoney_app;
GRANT USAGE ON SCHEMA public TO honeymoney_app;

-- Sur les futures tables de l'administrateur : données seulement, pas la structure.
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO honeymoney_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public
  GRANT USAGE, SELECT ON SEQUENCES TO honeymoney_app;
