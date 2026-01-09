/**
 * FactoryWatch.cjs
 * 
 * HACK #26: "THE FACTORY-WATCH" (Production Signal)
 * 
 * Objective: Predict Quarterly Output via Pollution.
 * Method: OpenAQ API (Free) / PurpleAir Sensors.
 * Insight: High PM2.5 near Giga Texas = Factory running 24/7.
 *          Clean Air = Shutdown / Maintenance / Supply Shortage.
 */

const axios = require('axios');

class FactoryWatch {
    constructor() {
        this.endpoint = 'https://api.openaq.org/v2/measurements';
        this.locations = [
            { name: 'Tesla Fremont', lat: 37.492, long: -121.944, ticker: 'TSLA' },
            { name: 'Giga Texas', lat: 30.222, long: -97.617, ticker: 'TSLA' }
        ];
    }

    async scanAirQuality() {
        console.log('🏭 [FactoryWatch] Sniffing Air Quality near Gigafactories...');
        const results = [];

        for (const loc of this.locations) {
            try {
                // Search for PM2.5 within 5km of factory
                const params = {
                    coordinates: `${loc.lat},${loc.long}`,
                    radius: 5000,
                    parameter: 'pm25',
                    limit: 1,
                    order_by: 'local',
                    sort: 'desc'
                };

                const response = await axios.get(this.endpoint, { params });
                const data = response.data.results;

                if (data.length > 0) {
                    const measurement = data[0];
                    const val = measurement.value;

                    // Heuristic: > 15 is "Busy", > 35 is "Full Capacity"
                    const status = val > 20 ? 'HIGH_OUTPUT' : 'LOW_OUTPUT';

                    console.log(`   🏭 ${loc.name}: PM2.5 is ${val} (${status})`);

                    results.push({
                        ticker: loc.ticker,
                        factory: loc.name,
                        pm25: val,
                        status
                    });
                }

            } catch (error) {
                console.warn(`⚠️ [FactoryWatch] Sensor read failed for ${loc.name}: ${error.message}`);
            }
        }
        return results;
    }
}

module.exports = new FactoryWatch();
