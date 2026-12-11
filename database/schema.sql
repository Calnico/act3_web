CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE TABLE IF NOT EXISTS users (
 id bigserial PRIMARY KEY, auth0_sub text UNIQUE NOT NULL,
 display_name text NOT NULL, email text, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS categories (id serial PRIMARY KEY, name text UNIQUE NOT NULL);
CREATE TABLE IF NOT EXISTS books (
 id serial PRIMARY KEY, category_id integer NOT NULL REFERENCES categories(id),
 title text NOT NULL, author text NOT NULL, year integer NOT NULL CHECK(year BETWEEN 1400 AND 2200),
 kind text NOT NULL CHECK(kind IN ('book','magazine')), description text NOT NULL,
 price numeric(10,2) NOT NULL CHECK(price>=0), stock integer NOT NULL CHECK(stock>=0)
);
CREATE TABLE IF NOT EXISTS orders (
 id bigserial PRIMARY KEY, user_id bigint NOT NULL REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS order_items (
 order_id bigint NOT NULL REFERENCES orders(id), book_id integer NOT NULL REFERENCES books(id),
 quantity integer NOT NULL CHECK(quantity BETWEEN 1 AND 20), unit_price numeric(10,2) NOT NULL CHECK(unit_price>=0),
 PRIMARY KEY(order_id,book_id)
);
CREATE TABLE IF NOT EXISTS spaces (
 id serial PRIMARY KEY, name text NOT NULL, capacity integer NOT NULL CHECK(capacity>0), description text NOT NULL
);
CREATE TABLE IF NOT EXISTS reservations (
 id bigserial PRIMARY KEY, user_id bigint NOT NULL REFERENCES users(id), space_id integer NOT NULL REFERENCES spaces(id),
 starts_at timestamptz NOT NULL, ends_at timestamptz NOT NULL, cancelled_at timestamptz,
 CHECK(ends_at-starts_at BETWEEN interval '30 minutes' AND interval '8 hours'),
 EXCLUDE USING gist (space_id WITH =, tstzrange(starts_at,ends_at,'[)') WITH &&) WHERE (cancelled_at IS NULL)
);
CREATE INDEX IF NOT EXISTS orders_user_idx ON orders(user_id,created_at DESC);
CREATE INDEX IF NOT EXISTS reservations_user_idx ON reservations(user_id);
CREATE INDEX IF NOT EXISTS books_category_idx ON books(category_id);
