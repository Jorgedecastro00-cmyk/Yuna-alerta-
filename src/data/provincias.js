// Provincias de la región Cibao Nordeste y la cuenca del Yuna, con las coordenadas
// de su ciudad principal. Se usan para consultar el clima en OpenWeatherMap.
export const PROVINCIAS = [
  { id: 'duarte', nombre: 'Duarte', ciudad: 'San Francisco de Macorís', lat: 19.3009, lon: -70.2528 },
  { id: 'hermanas-mirabal', nombre: 'Hermanas Mirabal', ciudad: 'Salcedo', lat: 19.3784, lon: -70.4172 },
  { id: 'maria-trinidad-sanchez', nombre: 'María Trinidad Sánchez', ciudad: 'Nagua', lat: 19.3822, lon: -69.8486 },
  { id: 'samana', nombre: 'Samaná', ciudad: 'Santa Bárbara de Samaná', lat: 19.2058, lon: -69.3364 },
  { id: 'sanchez-ramirez', nombre: 'Sánchez Ramírez', ciudad: 'Cotuí', lat: 19.0525, lon: -70.1494 },
];

export const NOMBRES_PROVINCIAS = PROVINCIAS.map((p) => p.nombre);
