-- Après une erreur voulue, psql continue le test.
\set ON_ERROR_ROLLBACK on
BEGIN;

-- Données d'essai : deux utilisateurs et une catégorie de dépense appartenant au premier.
INSERT INTO users (id, username, email, password_hash, updated_at) VALUES
  ('00000000-0000-0000-0000-00000000000a', 'a', 'a@test.local', 'x', now()),
  ('00000000-0000-0000-0000-00000000000b', 'b', 'b@test.local', 'x', now());
INSERT INTO categories (id, user_id, name, type, color, icon) VALUES
  ('00000000-0000-0000-0000-00000000000c', '00000000-0000-0000-0000-00000000000a', 'Courses', 'EXPENSE', '#E7B82E', 'cart');

\echo '1. Transaction valide : doit REUSSIR'
INSERT INTO transactions (id, user_id, category_id, title, amount, type, transaction_date, updated_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-00000000000c', 'Pain', 2.50, 'EXPENSE', current_date, now());

\echo '2. Montant negatif : doit ECHOUER'
INSERT INTO transactions (id, user_id, category_id, title, amount, type, transaction_date, updated_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-00000000000c', 'Erreur', -5, 'EXPENSE', current_date, now());

\echo '3. Revenu dans une categorie de depense : doit ECHOUER'
INSERT INTO transactions (id, user_id, category_id, title, amount, type, transaction_date, updated_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-00000000000c', 'Erreur', 5, 'INCOME', current_date, now());

\echo '4. Categorie d un autre utilisateur : doit ECHOUER'
INSERT INTO transactions (id, user_id, category_id, title, amount, type, transaction_date, updated_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-00000000000c', 'Erreur', 5, 'EXPENSE', current_date, now());

\echo '5. Mois 13 : doit ECHOUER'
INSERT INTO budgets (id, user_id, category_id, amount_limit, month, year, updated_at) VALUES
  (gen_random_uuid(), '00000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-00000000000c', 100, 13, 2027, now());

-- Annule tout : aucune donnée d'essai ne reste.
ROLLBACK;
