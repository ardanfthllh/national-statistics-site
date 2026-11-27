// AmeriStat data: every figure carries its source and the year it describes.
// Sources: U.S. Census Bureau (population, income, poverty), Bureau of Economic
// Analysis (GDP), Bureau of Labor Statistics (jobs, prices), CDC/NCHS (births,
// deaths, life expectancy), U.S. Department of the Treasury (federal debt).
// Figures are the published headline values for the year stated; per-capita
// figures marked "computed" are simple divisions of two published figures.

export const COUNTRY = {
  name: 'United States',
  shortName: 'United States',
  capital: 'Washington, D.C.',
  areaKm2: '9.83 million km²',
  areaSource: 'U.S. Census Bureau',
};

export const HEADLINES = [
  { label: 'Population', value: '340.1M', note: 'July 1, 2024 estimate', source: 'U.S. Census Bureau, 2024' },
  { label: 'GDP', value: '$29.72T', note: 'Nominal, current dollars', source: 'Bureau of Economic Analysis, 2024' },
  { label: 'GDP per person', value: '$87,400', note: 'Computed from BEA + Census', source: 'Computed, 2024' },
  { label: 'Unemployment', value: '4.0%', note: 'Annual average rate', source: 'Bureau of Labor Statistics, 2024' },
  { label: 'Median household income', value: '$80,610', note: 'Per household, per year', source: 'U.S. Census Bureau, 2023' },
  { label: 'Inflation (CPI)', value: '2.9%', note: 'Annual average change', source: 'Bureau of Labor Statistics, 2024' },
  { label: 'Life expectancy', value: '78.4 yrs', note: 'At birth', source: 'CDC / NCHS, 2023' },
  { label: 'Federal debt', value: '$36.2T', note: 'Gross federal debt', source: 'U.S. Treasury, Dec 2024' },
];

// Population, July 1 estimates, millions. Source: U.S. Census Bureau.
export const POPULATION_SERIES = [
  { year: 2015, value: 321.4 },
  { year: 2016, value: 323.1 },
  { year: 2017, value: 325.1 },
  { year: 2018, value: 327.2 },
  { year: 2019, value: 328.3 },
  { year: 2020, value: 331.5 },
  { year: 2021, value: 332.3 },
  { year: 2022, value: 333.9 },
  { year: 2023, value: 336.8 },
  { year: 2024, value: 340.1 },
];

// Nominal GDP, current dollars, $ trillion. Source: Bureau of Economic Analysis.
export const GDP_SERIES = [
  { year: 2015, value: 18.3 },
  { year: 2016, value: 18.8 },
  { year: 2017, value: 19.61 },
  { year: 2018, value: 20.66 },
  { year: 2019, value: 21.54 },
  { year: 2020, value: 21.32 },
  { year: 2021, value: 23.68 },
  { year: 2022, value: 26.01 },
  { year: 2023, value: 27.72 },
  { year: 2024, value: 29.72 },
];

// Unemployment rate, annual average, %. Source: Bureau of Labor Statistics.
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 5.3 },
  { year: 2016, value: 4.9 },
  { year: 2017, value: 4.4 },
  { year: 2018, value: 3.9 },
  { year: 2019, value: 3.7 },
  { year: 2020, value: 8.1 },
  { year: 2021, value: 5.4 },
  { year: 2022, value: 3.6 },
  { year: 2023, value: 3.6 },
  { year: 2024, value: 4.0 },
];

// Consumer Price Index, annual average change, %. Source: Bureau of Labor Statistics.
export const INFLATION_SERIES = [
  { year: 2015, value: 0.1 },
  { year: 2016, value: 1.3 },
  { year: 2017, value: 2.1 },
  { year: 2018, value: 2.4 },
  { year: 2019, value: 1.8 },
  { year: 2020, value: 1.2 },
  { year: 2021, value: 4.7 },
  { year: 2022, value: 8.0 },
  { year: 2023, value: 4.1 },
  { year: 2024, value: 2.9 },
];

// Age structure, share of population. Source: U.S. Census Bureau, 2023.
export const AGE_GROUPS = [
  { group: 'Under 18', share: 21.7 },
  { group: '18 to 64', share: 60.5 },
  { group: '65 and over', share: 17.8 },
];

// Population facts. Sources: Census Bureau (growth, migration), CDC/NCHS (births, deaths).
export const POPULATION_FACTS = [
  { label: 'Population growth, 2023–24', value: '+0.98%', source: 'U.S. Census Bureau, 2024' },
  { label: 'Net international migration, 2023–24', value: '2.8 million', source: 'U.S. Census Bureau, 2024' },
  { label: 'Births', value: '3.60 million', source: 'CDC / NCHS, 2023' },
  { label: 'Deaths', value: '3.09 million', source: 'CDC / NCHS, 2023' },
  { label: 'Median age', value: '38.9 years', source: 'U.S. Census Bureau, 2023' },
  { label: 'Life expectancy at birth', value: '78.4 years', source: 'CDC / NCHS, 2023' },
];

// Largest cities, July 1 estimates. Source: U.S. Census Bureau, 2024.
export const CITIES = [
  { city: 'New York', state: 'New York', population: '8.48M' },
  { city: 'Los Angeles', state: 'California', population: '3.88M' },
  { city: 'Chicago', state: 'Illinois', population: '2.64M' },
  { city: 'Houston', state: 'Texas', population: '2.31M' },
  { city: 'Phoenix', state: 'Arizona', population: '1.67M' },
];

// Economy facts. Sources: BEA, BLS, Census Bureau, U.S. Treasury.
export const ECONOMY_FACTS = [
  { label: 'GDP', value: '$29.72 trillion', source: 'Bureau of Economic Analysis, 2024' },
  { label: 'GDP per person', value: '$87,400', source: 'Computed from BEA + Census, 2024' },
  { label: 'Median household income', value: '$80,610', source: 'U.S. Census Bureau, 2023' },
  { label: 'Poverty rate', value: '11.1%', source: 'U.S. Census Bureau, 2023' },
  { label: 'Labor force', value: '168.3 million', source: 'Bureau of Labor Statistics, 2024' },
  { label: 'Federal debt', value: '$36.2 trillion', source: 'U.S. Treasury, Dec 2024' },
  { label: 'Debt per person', value: '$106,000', source: 'Computed from Treasury + Census, 2024' },
];

// Ten largest states. Population: U.S. Census Bureau, July 1 2024 estimates.
// GDP: Bureau of Economic Analysis, 2024, current dollars. Per-person GDP computed.
export const STATES = [
  { state: 'California', population: 39.43, share: 11.6, gdp: 4103, gdpPerPerson: 104100 },
  { state: 'Texas', population: 31.29, share: 9.2, gdp: 2709, gdpPerPerson: 86600 },
  { state: 'Florida', population: 23.37, share: 6.9, gdp: 1645, gdpPerPerson: 70400 },
  { state: 'New York', population: 19.87, share: 5.8, gdp: 2297, gdpPerPerson: 115600 },
  { state: 'Pennsylvania', population: 13.08, share: 3.8, gdp: 1053, gdpPerPerson: 80500 },
  { state: 'Illinois', population: 12.71, share: 3.7, gdp: 1137, gdpPerPerson: 89500 },
  { state: 'Ohio', population: 11.88, share: 3.5, gdp: 902, gdpPerPerson: 75900 },
  { state: 'Georgia', population: 11.18, share: 3.3, gdp: 900, gdpPerPerson: 80500 },
  { state: 'North Carolina', population: 11.05, share: 3.2, gdp: 848, gdpPerPerson: 76700 },
  { state: 'Michigan', population: 10.14, share: 3.0, gdp: 718, gdpPerPerson: 70800 },
];

// Every source behind the figures on this site.
export const SOURCES = [
  { name: 'U.S. Census Bureau', what: 'Population estimates, median age, median household income, poverty rate, largest cities and states', year: '2023–2024', url: 'census.gov' },
  { name: 'Bureau of Economic Analysis', what: 'Gross domestic product, national and by state', year: '2015–2024', url: 'bea.gov' },
  { name: 'Bureau of Labor Statistics', what: 'Unemployment rate, consumer price inflation, labor force', year: '2015–2024', url: 'bls.gov' },
  { name: 'CDC / National Center for Health Statistics', what: 'Births, deaths, life expectancy at birth', year: '2023', url: 'cdc.gov/nchs' },
  { name: 'U.S. Department of the Treasury', what: 'Gross federal debt', year: 'Dec 2024', url: 'fiscaldata.treasury.gov' },
];
