CREATE TABLE IF NOT EXISTS products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  description TEXT,
  price       DECIMAL(10,2) NOT NULL,
  images      TEXT[] DEFAULT '{}',
  category    VARCHAR(100),
  stock       INTEGER DEFAULT 0,
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS variants (
  id         SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  name       VARCHAR(100) NOT NULL,
  stock      INTEGER DEFAULT 0
);

INSERT INTO products (name, description, price, images, category, stock)
VALUES
  ('Celestial Ring', 'Anneau en acier 316L, finition or champagne', 28.00, '{}', 'rings', 50),
  ('Dune Bracelet', 'Bracelet chainette acier 316L', 34.00, '{}', 'bracelets', 30),
  ('Lune Necklace', 'Collier pendentif lune acier 316L', 45.00, '{}', 'necklaces', 40);
