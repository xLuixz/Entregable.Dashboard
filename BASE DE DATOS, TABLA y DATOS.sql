create database crudproductos;
use crudproductos;

create table productos(
	id int primary key auto_increment,
    nombre char(100) not null,
    categoria enum('Tecnología', 'Periféricos', 'Muebles', 'Accesorios') not null,
    precio decimal (10,2) not null,
    stock int not null default 0,
    estado enum('Disponible', 'Agotado', 'En Oferta') not null,
    fecha_creacion timestamp default current_timestamp,
    fecha_actualizacion timestamp default current_timestamp on update current_timestamp
    );
    
insert into productos (nombre, categoria, precio, stock, estado) values
('Laptop ASUS Vivobook 15', 'tecnología', 2150.00, 8, 'disponible'),
('Mouse Logitech G203 White', 'periféricos', 95.00, 15, 'en oferta'),
('Teclado Mecánico Razer BlackWidow', 'periféricos', 450.00, 0, 'agotado'),
('Silla Gamer Antryx Xtreme', 'muebles', 580.00, 5, 'disponible'),
('Monitor LG 27" UltraGear 144Hz', 'tecnología', 980.00, 4, 'en oferta'),
('Escritorio Gamer con Luces LED', 'muebles', 320.00, 3, 'disponible'),
('Audífonos Corsair HS55', 'periféricos', 210.00, 0, 'agotado'),
('Mouse Pad Speed 90x40cm', 'accesorios', 40.00, 40, 'disponible'),
('Impresora HP Smart Tank 515', 'tecnología', 690.00, 6, 'disponible'),
('Webcam Logitech C920 Pro', 'accesorios', 280.00, 10, 'en oferta'),
('SSD NVMe Kingston 1TB', 'tecnología', 290.00, 20, 'disponible'),
('Memoria RAM Fury 16GB DDR4', 'tecnología', 180.00, 12, 'disponible'),
('Case Corsair 4000D Airflow', 'tecnología', 380.00, 0, 'agotado'),
('Soporte de Pared para TV 55"', 'accesorios', 85.00, 25, 'en oferta'),
('Lámpara de Monitor Xiaomi', 'accesorios', 150.00, 15, 'disponible'),
('Router ASUS RT-AX58U Wi-Fi 6', 'tecnología', 520.00, 7, 'disponible'),
('Silla de Oficina Ergonómica Negra', 'muebles', 280.00, 10, 'en oferta'),
('Micrófono HyperX QuadCast S', 'periféricos', 650.00, 2, 'disponible'),
('Cable DisplayPort 1.4 Pro', 'accesorios', 45.00, 50, 'disponible'),
('Disco Externo WD Elements 2TB', 'tecnología', 310.00, 0, 'agotado');