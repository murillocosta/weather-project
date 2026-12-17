const GEOCODING_URL =
  'https://geocoding-api.open-meteo.com/v1/search';

const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast';

async function request(endpoint, params, signal) {
  const url = new URL(endpoint);

  url.search = new URLSearchParams(params).toString();

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      'Não foi possível consultar os dados. Tente novamente.'
    );
  }

  const data = await response.json();

  if (data.error) {
    throw new Error('O serviço meteorológico retornou um erro.');
  }

  return data;
}

export async function buscarCidades(nome, signal) {
  const data = await request(
    GEOCODING_URL,
    {
      name: nome.trim(),
      count: 10,
      language: 'pt',
      countryCode: 'BR',
      format: 'json',
    },
    signal
  );

  return (data.results || []).filter(
    cidade => cidade.country_code === 'BR'
  );
}

export async function buscarPrevisao(cidade, signal) {
  const data = await request(
    WEATHER_URL,
    {
      latitude: cidade.latitude,
      longitude: cidade.longitude,

      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'is_day',
        'weather_code',
        'cloud_cover',
        'pressure_msl',
        'wind_speed_10m',
        'wind_direction_10m',
      ].join(','),

      hourly: [
        'temperature_2m',
        'precipitation_probability',
        'weather_code',
        'is_day',
      ].join(','),

      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'sunrise',
        'sunset',
        'precipitation_probability_max',
        'precipitation_sum',
      ].join(','),

      timezone: 'auto',
      forecast_days: 7,
      temperature_unit: 'celsius',
      wind_speed_unit: 'kmh',
      precipitation_unit: 'mm',
    },
    signal
  );

  if (!data.current || !data.hourly || !data.daily) {
    throw new Error('Dados meteorológicos incompletos.');
  }

  return {
    cidade,
    ...data,
  };
}
