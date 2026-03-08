use crudproductos;
delimiter //

drop procedure if exists sp_insertar //
create procedure sp_insertar(
    p_nombre char(100),
    p_categoria enum('tecnología', 'periféricos', 'muebles', 'accesorios'),
    p_precio decimal(10,2),
    p_stock int,
    p_estado enum('disponible', 'agotado', 'en oferta')
)
begin
    insert into productos (nombre, categoria, precio, stock, estado)
    values (p_nombre, p_categoria, p_precio, p_stock, p_estado);
end //

drop procedure if exists sp_editar //
create procedure sp_editar(
    p_id int,
    p_nombre char(100),
    p_categoria enum('tecnología', 'periféricos', 'muebles', 'accesorios'),
    p_precio decimal(10,2),
    p_stock int,
    p_estado enum('disponible', 'agotado', 'en oferta')
)
begin
    if p_stock = 0 then 
        set p_estado = 'agotado';
    elseif p_stock > 0 and p_estado = 'agotado' then 
        set p_estado = 'disponible';
    end if;

    update productos 
    set 
        nombre = p_nombre, 
        categoria = p_categoria, 
        precio = p_precio, 
        stock = p_stock, 
        estado = p_estado 
    where id = p_id;
end //

drop procedure if exists sp_eliminar //
create procedure sp_eliminar(p_id int)
begin
    delete from productos where id = p_id;
end //

drop procedure if exists sp_mostrar //
create procedure sp_mostrar()
begin
    select 
        id, 
        nombre, 
        categoria, 
        precio, 
        stock, 
        estado, 
        date_format(fecha_actualizacion, '%d/%m/%y %h:%i') as fecha_actualizacion
    from productos 
    order by fecha_actualizacion desc;
end //

drop procedure if exists sp_estadisticas //
create procedure sp_estadisticas()
begin
    select 
        count(*) as total,
        sum(case when estado = 'disponible' then 1 else 0 end) as disponible,
        sum(case when estado = 'en oferta' then 1 else 0 end) as oferta,
        sum(case when estado = 'agotado' then 1 else 0 end) as agotado
    from productos;
end //

drop procedure if exists sp_datos_graficos //
create procedure sp_datos_graficos()
begin
    select 
        categoria as name, 
        count(*) as cantidad, 
        sum(precio * stock) as valorTotal
    from productos 
    group by categoria;
end //

delimiter ;