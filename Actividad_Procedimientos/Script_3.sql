DELIMITER //

CREATE PROCEDURE ContarEmpleados()
BEGIN
    SELECT COUNT(*) AS Total_Empleados
    FROM empleado;
END //

DELIMITER ;

CALL ContarEmpleados();