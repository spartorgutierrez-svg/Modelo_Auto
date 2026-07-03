CREATE TABLE IF NOT EXISTS `Modelo` (
    `id` int NOT NULL AUTO_INCREMENT,
    `nombre` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `Precio` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
    `Marca` int DEFAULT NULL,
  PRIMARY KEY (`id`)
)
--
-- Volcado de datos para la tabla `Modelo`
--

INSERT INTO `Modelo` (`id`, `nombre`, `Precio`, `Marca`) VALUES
(1, 'Toyota Corolla', '10.990.000', Toyota),
(2, 'Hyundai TUCSON', '8.990.000',  Hyundai),
(3, 'Suzuki Swift', '7.690.000', Suzuki);
COMMIT;