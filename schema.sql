CREATE DATABASE JB_STORE;
GO
USE JB_STORE;
GO

CREATE TABLE cliente (
    id_cliente INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE,
    telefono VARCHAR(20),
    direccion VARCHAR(150)
);

CREATE TABLE usuario (
    id_usuario INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100) NOT NULL UNIQUE,
    contraseña VARCHAR(255) NOT NULL,
    rol VARCHAR(20) NOT NULL DEFAULT 'Empleado',
    CONSTRAINT CK_usuario_rol CHECK (rol='Empleado' OR rol='Administrador')
);

CREATE TABLE producto (
    id_producto INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL
);

CREATE TABLE proveedor (
    id_proveedor INT IDENTITY(1,1) PRIMARY KEY,
    nombre NVARCHAR(100) NOT NULL,
    correo NVARCHAR(100),
    telefono NVARCHAR(20),
    direccion NVARCHAR(150)
);

CREATE TABLE proveedor_producto (
    id_producto INT NOT NULL,
    id_proveedor INT NOT NULL,
    CONSTRAINT FK_pp_producto FOREIGN KEY (id_producto)
        REFERENCES producto(id_producto),
    CONSTRAINT FK_pp_proveedor FOREIGN KEY (id_proveedor)
        REFERENCES proveedor(id_proveedor)
);

CREATE TABLE venta (
    id_venta INT IDENTITY(1,1) PRIMARY KEY,
    id_cliente INT,
    fecha_venta DATE DEFAULT GETDATE(),
    total DECIMAL(10,2) NOT NULL,
    id_usuario INT,
    CONSTRAINT FK_venta_cliente FOREIGN KEY(id_cliente)
        REFERENCES cliente(id_cliente)
        ON UPDATE CASCADE
        ON DELETE SET NULL,
    CONSTRAINT FK_venta_usuario FOREIGN KEY(id_usuario)
        REFERENCES usuario(id_usuario)
);

CREATE TABLE detalle_venta (
    id_detalle INT IDENTITY(1,1) PRIMARY KEY,
    id_venta INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad INT NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL,
    CONSTRAINT FK_detalle_venta FOREIGN KEY(id_venta)
        REFERENCES venta(id_venta)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    CONSTRAINT FK_detalle_producto FOREIGN KEY(id_producto)
        REFERENCES producto(id_producto)
        ON UPDATE CASCADE
);
GO
