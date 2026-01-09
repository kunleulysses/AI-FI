/**
 * JetSet.cjs
 * 
 * HACK #22: "THE JET-SET" (M&A Radar)
 * 
 * Objective: Track Corporate Jets via OpenSky.
 * Method: OpenSky Network API (Anonymous Free Tier).
 * Insight: CEO jet landing in Omaha = Buffet Deal? Landing in competitor city = Merger?
 */

const axios = require('axios');

class JetSet {
    constructor() {
        this.baseUrl = 'https://opensky-network.org/api/states/all';
        // Detailed map of CEO Jets (ICAO24 Hex Codes)
        // These are public record but hard to find.
        this.targets = [
            { hex: 'a835af', owner: 'Elon Musk (Gulfstream)', ticker: 'TSLA' },
            { hex: 'a2dfe8', owner: 'Mark Zuckerberg', ticker: 'META' }
            // Add more hex codes as discovered
        ];
    }

    async trackJets() {
        console.log('✈️ [JetSet] Scanning Airspace for CEO traffic...');

        try {
            // Free tier (Anonymous) allows retrieval of all states
            // Filter by ICAO hex in post-processing because API param requires auth for some endpoints
            // Actually, ?icao24= param works on free tier for specific lookup

            const hexes = this.targets.map(t => t.hex).join(',');
            const url = `${this.baseUrl}?icao24=${hexes}`;

            const response = await axios.get(url, { timeout: 5000 });

            // OpenSky returns { time: 123, states: [ [icao, callsign, origin, time_pos, last_contact, long, lat, ... ] ] }
            const states = response.data.states || [];

            const traffic = states.map(state => {
                const hex = state[0];
                const target = this.targets.find(t => t.hex === hex);
                return {
                    owner: target.owner,
                    ticker: target.ticker,
                    long: state[5],
                    lat: state[6],
                    onGround: state[8],
                    velocity: state[9]
                };
            });

            traffic.forEach(jet => {
                const status = jet.onGround ? "Landed" : "Airborne";
                console.log(`   ✈️ ${jet.owner}: ${status} at ${jet.lat}, ${jet.long}`);
            });

            return traffic;

        } catch (error) {
            console.warn(`⚠️ [JetSet] Radar scan failed: ${error.message}`);
            return [];
        }
    }
}

module.exports = new JetSet();
