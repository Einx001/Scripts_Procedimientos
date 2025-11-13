create database if not exists Empresa;
use Empresa;

create table if not exists empleado(
	Id_empleado int unique not null primary key,
    Nombre_empleado varchar(50) not null,
    Salario_empleado decimal (10,2)
);


