use Empresa;

delimiter //

create procedure VarEmpleados()
begin
	select * from empleado;
end //

delimiter ;

DROP PROCEDURE IF EXISTS VarEmpleados;

call VarEmpleados;