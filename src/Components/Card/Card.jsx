import {
  FiSun,
  FiMoon,
  FiCloud,
  FiCloudRain,
  FiCloudDrizzle,
  FiCloudLightning,
  FiCloudSnow,
  FiWind,
  FiDroplet,
  FiThermometer,
  FiCompass,
  FiSunrise,
  FiSunset,
  FiMapPin,
  FiActivity,
  FiHelpCircle,
} from 'react-icons/fi';

function condicaoTempo(code, isDay = 1) {
  if (code === 0) {
    return {
      nome: 'Céu limpo',
      Icon: isDay ? FiSun : FiMoon,
    };
  }

  if ([1, 2].includes(code)) {
    return {
      nome: 'Parcialmente nublado',
      Icon: FiCloud,
    };
  }

  if (code === 3) {
    return {
      nome: 'Nublado',
      Icon: FiCloud,
    };
  }

  if ([45, 48].includes(code)) {
    return {
      nome: 'Neblina',
      Icon: FiCloud,
    };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return {
      nome: 'Garoa',
      Icon: FiCloudDrizzle,
    };
  }

  if ([61, 63, 65, 66, 67].includes(code)) {
    return {
      nome: 'Chuva',
      Icon: FiCloudRain,
    };
  }

  if ([80, 81, 82].includes(code)) {
    return {
      nome: 'Pancadas de chuva',
      Icon: FiCloudRain,
    };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return {
      nome: 'Neve',
      Icon: FiCloudSnow,
    };
  }

  if ([95, 96, 99].includes(code)) {
    return {
      nome: 'Tempestade',
      Icon: FiCloudLightning,
    };
  }

  return {
    nome: 'Condição indisponível',
    Icon: FiHelpCircle,
  };
}

function formatarNumero(valor, unidade = '') {
  if (!Number.isFinite(valor)) {
    return '—';
  }

  return `${Math.round(valor)}${unidade}`;
}

function formatarHora(data) {
  return data ? data.slice(11, 16) : '—';
}

function formatarDia(data) {
  if (!data) return '—';

  return new Intl.DateTimeFormat('pt-BR', {
    weekday: 'short',
    timeZone: 'UTC',
  }).format(
    new Date(`${data}T12:00:00Z`)
  );
}

function formatarData(data) {
  if (!data) return '';

  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
    timeZone: 'UTC',
  }).format(
    new Date(`${data}T12:00:00Z`)
  );
}

function direcaoVento(graus) {
  if (!Number.isFinite(graus)) return '—';

  const direcoes = [
    'N', 'NE', 'L', 'SE',
    'S', 'SO', 'O', 'NO',
  ];

  return direcoes[Math.round(graus / 45) % 8];
}

function Metric({
  icon: Icon,
  label,
  value,
  description,
}) {
  return (
    <article className="metric">

      <div className="metric-label">
        <Icon />
        <span>{label}</span>
      </div>

      <strong>{value}</strong>

      {description && (
        <small>{description}</small>
      )}

    </article>
  );
}

function HourlyForecast({ hourly, currentTime }) {
  const horas = hourly.time
    .map((time, index) => ({
      time,
      temp: hourly.temperature_2m[index],
      rain: hourly.precipitation_probability[index],
      code: hourly.weather_code[index],
      isDay: hourly.is_day[index],
    }))
    .filter(hora => hora.time >= currentTime)
    .slice(0, 12);

  return (
    <section className="panel hourly-panel">

      <div className="panel-heading">

        <div>
          <h2>Próximas horas</h2>
          <p>Probabilidade de precipitação por hora</p>
        </div>

        <FiActivity />

      </div>

      <div className="hourly-scroll">

        <div className="hourly-grid">

          {horas.map(hora => {
            const { Icon, nome } = condicaoTempo(
              hora.code,
              hora.isDay
            );

            const rain = Number.isFinite(hora.rain)
              ? Math.max(0, Math.min(100, hora.rain))
              : null;

            return (
              <div
                className="hour-column"
                key={hora.time}
              >

                <span className="hour-label">
                  {formatarHora(hora.time)}
                </span>

                <Icon
                  className="hour-icon"
                  title={nome}
                  aria-label={nome}
                />

                <strong className="hour-temp">
                  {formatarNumero(hora.temp, '°')}
                </strong>

                <div className="rain-track">

                  {rain !== null && (
                    <div
                      className="rain-bar"
                      style={{ height: `${rain}%` }}
                    />
                  )}

                </div>

                <span className="rain-percent">
                  {formatarNumero(rain, '%')}
                </span>

              </div>
            );
          })}

        </div>

      </div>

      <div className="chart-legend">
        <span />
        Probabilidade de precipitação na hora precedente
      </div>

    </section>
  );
}

function DailyForecast({ daily }) {
  const temperatures = [
    ...daily.temperature_2m_min,
    ...daily.temperature_2m_max,
  ].filter(Number.isFinite);

  const globalMin = temperatures.length
    ? Math.min(...temperatures)
    : 0;

  const globalMax = temperatures.length
    ? Math.max(...temperatures)
    : 1;

  const range = Math.max(globalMax - globalMin, 1);

  return (
    <section className="panel daily-panel">

      <div className="panel-heading">

        <div>
          <h2>Próximos 7 dias</h2>
          <p>Temperaturas e precipitação</p>
        </div>

      </div>

      <div className="daily-list">

        {daily.time.map((date, index) => {
          const min = daily.temperature_2m_min[index];
          const max = daily.temperature_2m_max[index];

          const rain =
            daily.precipitation_probability_max[index];

          const { Icon, nome } = condicaoTempo(
            daily.weather_code[index]
          );

          const valid =
            Number.isFinite(min) &&
            Number.isFinite(max);

          const left = valid
            ? ((min - globalMin) / range) * 100
            : 0;

          const width = valid
            ? ((max - min) / range) * 100
            : 0;

          return (
            <div className="daily-row" key={date}>

              <span className="day-name">
                {index === 0
                  ? 'Hoje'
                  : formatarDia(date)}
              </span>

              <Icon
                className="day-icon"
                title={nome}
                aria-label={nome}
              />

              <span
                className="day-rain"
                title="Maior probabilidade horária do dia"
              >
                <FiDroplet />
                {formatarNumero(rain, '%')}
              </span>

              <div className="temperature-range">

                <span className="temp-min">
                  {formatarNumero(min, '°')}
                </span>

                <div className="temperature-track">

                  {valid && (
                    <div
                      className="temperature-bar"
                      style={{
                        left: `${left}%`,
                        width: `${Math.max(
                          Math.min(width, 100 - left),
                          0
                        )}%`,
                      }}
                    />
                  )}

                </div>

                <span className="temp-max">
                  {formatarNumero(max, '°')}
                </span>

              </div>

            </div>
          );
        })}

      </div>

      <p className="panel-note">
        A porcentagem representa a maior probabilidade
        horária de precipitação de cada dia.
      </p>

    </section>
  );
}

export default function Card({ previsao }) {
  const {
    cidade,
    current,
    hourly,
    daily,
  } = previsao;

  const { Icon, nome } = condicaoTempo(
    current.weather_code,
    current.is_day
  );

  const rainyCodes = [
    51, 53, 55, 56, 57,
    61, 63, 65, 66, 67,
    80, 81, 82,
    95, 96, 99,
  ];

  const sky = rainyCodes.includes(current.weather_code)
    ? 'rain'
    : !current.is_day
      ? 'night'
      : current.weather_code === 0
        ? 'clear'
        : 'cloudy';

  return (
    <div className="weather-dashboard">

      <section
        className="current-weather"
        data-sky={sky}
      >

        <div className="weather-location">

          <span>
            <FiMapPin />
            {cidade.admin1 || 'Brasil'}
          </span>

          <h2>{cidade.name}</h2>

          <p>{formatarData(current.time.slice(0, 10))}</p>

        </div>

        <div className="weather-main">

          <div>

            <div className="current-temperature">
              {formatarNumero(current.temperature_2m)}
              <span>°</span>
            </div>

            <h3>{nome}</h3>

            <p>
              Máx. {formatarNumero(
                daily.temperature_2m_max[0],
                '°'
              )}
              {' · '}
              Mín. {formatarNumero(
                daily.temperature_2m_min[0],
                '°'
              )}
            </p>

          </div>

          <Icon
            className="main-weather-icon"
            aria-hidden="true"
          />

        </div>

        <div className="weather-bottom">

          <span>
            <FiThermometer />

            Sensação de {formatarNumero(
              current.apparent_temperature,
              '°'
            )}
          </span>

          <span>
            Horário local: {formatarHora(current.time)}
          </span>

        </div>

      </section>

      <HourlyForecast
        hourly={hourly}
        currentTime={current.time}
      />

      <div className="forecast-layout">

        <DailyForecast daily={daily} />

        <section className="panel details-panel">

          <div className="panel-heading">

            <div>
              <h2>Condições atuais</h2>
              <p>Detalhes meteorológicos</p>
            </div>

          </div>

          <div className="metrics-grid">

            <Metric
              icon={FiDroplet}
              label="Umidade"
              value={formatarNumero(
                current.relative_humidity_2m,
                '%'
              )}
              description="Umidade relativa"
            />

            <Metric
              icon={FiWind}
              label="Vento"
              value={formatarNumero(
                current.wind_speed_10m,
                ' km/h'
              )}
              description={
                `Direção ${direcaoVento(
                  current.wind_direction_10m
                )}`
              }
            />

            <Metric
              icon={FiCompass}
              label="Pressão"
              value={formatarNumero(
                current.pressure_msl,
                ' hPa'
              )}
              description="Ao nível do mar"
            />

            <Metric
              icon={FiCloud}
              label="Nebulosidade"
              value={formatarNumero(
                current.cloud_cover,
                '%'
              )}
              description="Cobertura de nuvens"
            />

            <Metric
              icon={FiSunrise}
              label="Nascer do sol"
              value={formatarHora(daily.sunrise[0])}
              description="Horário local"
            />

            <Metric
              icon={FiSunset}
              label="Pôr do sol"
              value={formatarHora(daily.sunset[0])}
              description="Horário local"
            />

          </div>

          <div className="precipitation-total">

            <FiCloudRain />

            <div>
              <span>Precipitação prevista hoje</span>

              <strong>
                {Number.isFinite(
                  daily.precipitation_sum[0]
                )
                  ? `${daily.precipitation_sum[0].toLocaleString(
                      'pt-BR',
                      { maximumFractionDigits: 1 }
                    )} mm`
                  : '—'}
              </strong>
            </div>

          </div>

        </section>

      </div>

      <p className="forecast-disclaimer">
        Previsões baseadas em modelos meteorológicos.
        Os valores podem variar conforme as condições locais.
      </p>

    </div>
  );
}
