/**
 * FreePublicAPIs.cjs
 * 
 * Unified client for high-value FREE public APIs.
 * INDUSTRY-AGNOSTIC: Works for all AI-Fi clients across all verticals.
 * Industry-specific features loaded via IndustryVerticals and client Sigil DNA.
 */

const https = require('https');
const http = require('http');

class FreePublicAPIs {
    constructor() {
        this.name = 'FreePublicAPIs';

        // Universal API Endpoints (No Keys Required)
        this.endpoints = {
            // Weather - Open-Meteo (NO KEY NEEDED)
            weather: 'https://api.open-meteo.com/v1/forecast',
            weatherGeo: 'https://geocoding-api.open-meteo.com/v1/search',

            // Economic
            exchangeRate: 'https://api.exchangerate-api.com/v4/latest',

            // IP/Location
            ipGeo: 'https://ipapi.co',

            // Random/Utility
            randomUser: 'https://randomuser.me/api',
        };

        // Tax configurations by region/type (industry-agnostic)
        this.taxConfigs = {
            // Standard US sales tax by state
            standard_sales: {
                CA: { state: 0.0725, avg_local: 0.0125, total: 0.085 },
                NY: { state: 0.04, avg_local: 0.045, total: 0.085 },
                TX: { state: 0.0625, avg_local: 0.02, total: 0.0825 },
                FL: { state: 0.06, avg_local: 0.01, total: 0.07 },
                WA: { state: 0.065, avg_local: 0.025, total: 0.09 },
                // Add more states as needed
            },
            // Industry-specific adjustments
            cannabis_california: {
                excise: 0.15,
                state: 0.0725,
                local: 0.0225,
                city: 0.10  // Varies by city
            },
            hospitality: {
                lodging_tax: 0.12  // Average
            },
            exempt_nonprofit: {
                rate: 0
            },
            exempt_medical: {
                rate: 0
            },
            exempt_education: {
                rate: 0
            }
        };

        console.log('🌐 [FreePublicAPIs] Universal Data Client: LOADED');
    }

    /**
     * HTTP GET helper
     */
    async fetch(url) {
        return new Promise((resolve, reject) => {
            const protocol = url.startsWith('https') ? https : http;
            protocol.get(url, (res) => {
                let data = '';
                res.on('data', chunk => data += chunk);
                res.on('end', () => {
                    try {
                        resolve(JSON.parse(data));
                    } catch (e) {
                        resolve(data);
                    }
                });
            }).on('error', reject);
        });
    }

    // ============================================
    // WEATHER APIs (Universal - All Verticals)
    // ============================================

    /**
     * Get weather forecast for coordinates
     * Use cases: Delivery planning, event planning, agriculture, construction
     */
    async getWeather(lat, lon, options = {}) {
        const params = new URLSearchParams({
            latitude: lat,
            longitude: lon,
            current: 'temperature_2m,relative_humidity_2m,rain,weather_code,wind_speed_10m',
            hourly: options.hourly || 'temperature_2m,precipitation_probability,rain',
            daily: options.daily || 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum',
            timezone: options.timezone || 'auto',
            forecast_days: options.days || 7
        });

        try {
            const data = await this.fetch(`${this.endpoints.weather}?${params}`);
            return {
                success: true,
                location: { latitude: lat, longitude: lon },
                current: data.current,
                hourly: data.hourly,
                daily: data.daily,
                units: data.daily_units
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    /**
     * Geocode location name to coordinates (Universal)
     */
    async geocodeLocation(locationName) {
        try {
            const data = await this.fetch(
                `${this.endpoints.weatherGeo}?name=${encodeURIComponent(locationName)}&count=5&language=en&format=json`
            );
            return {
                success: true,
                results: (data.results || []).map(r => ({
                    name: r.name,
                    state: r.admin1,
                    country: r.country,
                    lat: r.latitude,
                    lon: r.longitude,
                    timezone: r.timezone,
                    population: r.population
                }))
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    /**
     * Get weather for location by name
     */
    async getWeatherByLocation(locationName, region = null) {
        const geo = await this.geocodeLocation(locationName);
        if (!geo.success || !geo.results.length) {
            return { success: false, error: 'Location not found' };
        }

        // Find best match (prefer region match if provided)
        let location = geo.results[0];
        if (region) {
            const regionMatch = geo.results.find(r =>
                r.state?.toLowerCase().includes(region.toLowerCase()) ||
                r.country?.toLowerCase().includes(region.toLowerCase())
            );
            if (regionMatch) location = regionMatch;
        }

        const weather = await this.getWeather(location.lat, location.lon);
        if (weather.success) {
            weather.location = location;
        }
        return weather;
    }

    // ============================================
    // ECONOMIC DATA APIs (Universal)
    // ============================================

    /**
     * Get currency exchange rates
     * Use cases: International commerce, travel, import/export
     */
    async getExchangeRates(baseCurrency = 'USD') {
        try {
            const data = await this.fetch(`${this.endpoints.exchangeRate}/${baseCurrency}`);
            return {
                success: true,
                base: data.base,
                date: data.date,
                rates: data.rates
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    // ============================================
    // IP GEOLOCATION (Universal)
    // ============================================

    /**
     * Get location from IP address
     * Use cases: Fraud detection, localization, analytics
     */
    async getIPLocation(ip = null) {
        try {
            const url = ip
                ? `${this.endpoints.ipGeo}/${ip}/json/`
                : `${this.endpoints.ipGeo}/json/`;
            const data = await this.fetch(url);
            return {
                success: true,
                ip: data.ip,
                city: data.city,
                region: data.region,
                country: data.country_name,
                countryCode: data.country_code,
                postal: data.postal,
                latitude: data.latitude,
                longitude: data.longitude,
                timezone: data.timezone,
                org: data.org
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    // ============================================
    // TAX CALCULATIONS (Industry-Aware)
    // ============================================

    /**
     * Calculate tax based on industry and location
     * @param {number} subtotal - Transaction subtotal
     * @param {string} taxMethod - Tax method from IndustryVerticals
     * @param {string} state - US state code (e.g., 'CA', 'NY')
     */
    calculateTax(subtotal, taxMethod = 'standard_sales', state = 'CA') {
        const config = this.taxConfigs[taxMethod];

        if (!config) {
            // Default to standard sales tax
            const stateConfig = this.taxConfigs.standard_sales[state] ||
                { state: 0.07, avg_local: 0.01, total: 0.08 };
            const tax = subtotal * stateConfig.total;
            return {
                subtotal,
                tax: Math.round(tax * 100) / 100,
                total: Math.round((subtotal + tax) * 100) / 100,
                rate: stateConfig.total,
                method: 'standard_sales'
            };
        }

        // Industry-specific tax calculations
        if (taxMethod === 'cannabis_california') {
            const exciseTax = subtotal * config.excise;
            const taxableAmount = subtotal + exciseTax;
            const salesTax = taxableAmount * (config.state + config.local);
            const cityTax = subtotal * config.city;

            return {
                subtotal,
                exciseTax: Math.round(exciseTax * 100) / 100,
                salesTax: Math.round(salesTax * 100) / 100,
                cityTax: Math.round(cityTax * 100) / 100,
                total: Math.round((subtotal + exciseTax + salesTax + cityTax) * 100) / 100,
                effectiveTaxRate: Math.round((exciseTax + salesTax + cityTax) / subtotal * 100 * 100) / 100,
                method: taxMethod
            };
        }

        if (taxMethod.startsWith('exempt')) {
            return {
                subtotal,
                tax: 0,
                total: subtotal,
                rate: 0,
                method: taxMethod,
                exempt: true
            };
        }

        // Hospitality
        if (taxMethod === 'hospitality') {
            const stateConfig = this.taxConfigs.standard_sales[state] || { total: 0.08 };
            const salesTax = subtotal * stateConfig.total;
            const lodgingTax = subtotal * config.lodging_tax;
            return {
                subtotal,
                salesTax: Math.round(salesTax * 100) / 100,
                lodgingTax: Math.round(lodgingTax * 100) / 100,
                total: Math.round((subtotal + salesTax + lodgingTax) * 100) / 100,
                method: taxMethod
            };
        }

        // Default fallback
        const stateConfig = this.taxConfigs.standard_sales[state] || { total: 0.08 };
        const tax = subtotal * stateConfig.total;
        return {
            subtotal,
            tax: Math.round(tax * 100) / 100,
            total: Math.round((subtotal + tax) * 100) / 100,
            rate: stateConfig.total,
            method: 'standard_sales'
        };
    }

    // ============================================
    // DELIVERY/LOGISTICS (Universal)
    // ============================================

    /**
     * Estimate delivery/service time based on weather
     * Use cases: Any delivery, field service, construction, events
     */
    async estimateDeliveryTime(originLat, originLon, baseMinutes = 30) {
        let adjustedMinutes = baseMinutes;
        const factors = [];

        // Get weather for origin
        const weather = await this.getWeather(originLat, originLon);
        if (weather.success && weather.current) {
            // Add time for rain
            if (weather.current.rain > 0) {
                adjustedMinutes += 15;
                factors.push('rain_delay');
            }
            // Add time for high winds
            if (weather.current.wind_speed_10m > 20) {
                adjustedMinutes += 10;
                factors.push('wind_delay');
            }
            // Add time for extreme temps (affects traffic)
            if (weather.current.temperature_2m > 35 || weather.current.temperature_2m < 0) {
                adjustedMinutes += 5;
                factors.push('extreme_temp');
            }
        }

        return {
            estimatedMinutes: adjustedMinutes,
            range: {
                min: Math.round(adjustedMinutes * 0.8),
                max: Math.round(adjustedMinutes * 1.5)
            },
            factors: factors.length ? factors : ['base_estimate'],
            weather: weather.success ? {
                temp: weather.current.temperature_2m,
                rain: weather.current.rain,
                wind: weather.current.wind_speed_10m
            } : null
        };
    }

    // ============================================
    // TEST DATA GENERATION (Development)
    // ============================================

    /**
     * Generate random user data (for testing any vertical)
     */
    async generateTestCustomer(count = 1, nationality = 'us') {
        try {
            const data = await this.fetch(`${this.endpoints.randomUser}?results=${count}&nat=${nationality}`);
            return {
                success: true,
                customers: data.results.map(u => ({
                    name: `${u.name.first} ${u.name.last}`,
                    email: u.email,
                    phone: u.phone,
                    address: {
                        street: `${u.location.street.number} ${u.location.street.name}`,
                        city: u.location.city,
                        state: u.location.state,
                        zip: u.location.postcode,
                        country: u.location.country
                    },
                    dob: u.dob.date,
                    age: u.dob.age,
                    avatar: u.picture.large
                }))
            };
        } catch (e) {
            return { success: false, error: e.message };
        }
    }

    // ============================================
    // STATUS
    // ============================================

    getStatus() {
        return {
            name: this.name,
            isIndustryAgnostic: true,
            apisAvailable: {
                weather: 'Open-Meteo (NO KEY)',
                geocoding: 'Open-Meteo (NO KEY)',
                exchangeRates: 'ExchangeRate-API (NO KEY)',
                ipGeolocation: 'ipapi.co (NO KEY for basic)',
                testDataGeneration: 'RandomUser.me (NO KEY)'
            },
            totalAPIs: 5,
            requiresAPIKey: false,
            supportsAllVerticals: true,
            taxMethods: Object.keys(this.taxConfigs),
            capabilities: [
                'Weather forecasting (16-day)',
                'Location geocoding',
                'Currency conversion',
                'IP geolocation',
                'Tax calculation (multi-industry)',
                'Delivery time estimation',
                'Test data generation'
            ]
        };
    }
}

// Singleton
let instance = null;
function getFreePublicAPIs() {
    if (!instance) {
        instance = new FreePublicAPIs();
    }
    return instance;
}

module.exports = { FreePublicAPIs, getFreePublicAPIs };
