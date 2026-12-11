-- Fictional catalogue and spaces for academic demonstration. Re-runnable.
INSERT INTO categories(id,name) VALUES (1,'Tecnología'),(2,'Ciencias'),(3,'Humanidades'),(4,'Diseño') ON CONFLICT DO NOTHING;
INSERT INTO books(id,category_id,title,author,year,kind,description,price,stock) VALUES
(1,1,'Pensar en código','Elena Vidal',2025,'book','Introducción práctica al pensamiento computacional y al diseño de programas.',29.90,40),
(2,4,'Diseñar lo cotidiano','Marcos Ríos',2024,'book','Una mirada al diseño centrado en las personas y los objetos que nos rodean.',24.50,25),
(3,2,'El lenguaje del universo','Lucía Martín',2025,'book','Una exploración de las ideas fundamentales de la física.',32.00,20),
(4,3,'La ciudad que compartimos','Ana Soler',2023,'book','Reflexiones sobre comunidad, espacio público y vida universitaria.',21.00,30),
(5,1,'Datos con sentido','Pablo Costa',2026,'book','Métodos para transformar datos en conocimiento útil.',35.00,25),
(6,3,'Aprender a preguntar','Inés Vega',2024,'book','Herramientas de pensamiento crítico para el aula y la investigación.',18.90,35),
(7,2,'Matemáticas visibles','David Lara',2025,'book','Conceptos matemáticos explicados mediante problemas y ejemplos.',27.00,28),
(8,4,'Tipografía y forma','Clara Gil',2024,'book','Fundamentos de composición, tipografía y comunicación visual.',31.50,15),
(9,1,'Redes para todos','Jorge León',2023,'book','Arquitecturas de red y fundamentos de comunicación digital.',26.00,22),
(10,2,'Biología del futuro','Sara Mora',2026,'book','Una introducción a la biología contemporánea y sus preguntas.',30.00,20),
(11,1,'Cuadernos de tecnología','Equipo Nexus',2026,'magazine','Número de prueba sobre desarrollo web e inteligencia artificial.',8.50,50),
(12,4,'Perspectivas de diseño','Equipo Nexus',2026,'magazine','Número de prueba dedicado al diseño editorial.',9.00,45)
ON CONFLICT DO NOTHING;
INSERT INTO spaces(id,name,capacity,description) VALUES
(1,'Ventana',1,'Puesto individual junto a la ventana. Trabajo silencioso.'),
(2,'Lectura',2,'Mesa para lectura y estudio compartido.'),
(3,'Taller',4,'Mesa de trabajo para proyectos en equipo.'),
(4,'Encuentro',6,'Espacio para reuniones y sesiones colaborativas.') ON CONFLICT DO NOTHING;
INSERT INTO users(auth0_sub,display_name) VALUES('seed|academic','Usuario de prueba') ON CONFLICT DO NOTHING;
INSERT INTO orders(id,user_id) SELECT 1,id FROM users WHERE auth0_sub='seed|academic' ON CONFLICT DO NOTHING;
INSERT INTO order_items(order_id,book_id,quantity,unit_price) SELECT 1,id,11-id,price FROM books WHERE id<=10 ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('categories','id'),(SELECT max(id) FROM categories));
SELECT setval(pg_get_serial_sequence('books','id'),(SELECT max(id) FROM books));
SELECT setval(pg_get_serial_sequence('spaces','id'),(SELECT max(id) FROM spaces));
SELECT setval(pg_get_serial_sequence('orders','id'),(SELECT max(id) FROM orders));
