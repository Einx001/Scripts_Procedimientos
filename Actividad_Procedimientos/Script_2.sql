DELIMITER //

CREATE PROCEDURE VerPorSalario (IN SalarioMinimo DECIMAL(10,2))
BEGIN
    SELECT Nombre_empleado, Salario_empleado
    FROM empleado
    WHERE Salario_empleado >= SalarioMinimo;
END //

DELIMITER ;

CALL VerPorSalario(3000.00);

-- Linea para eliminar un procedimiento: --

DROP PROCEDURE IF EXISTS VerPorSalario;