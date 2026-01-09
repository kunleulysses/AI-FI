/**
 * LiquidationStream.cjs
 * 
 * HACK #23: "THE LIQUIDATION-STREAM" (The Rekt-Meter)
 * 
 * Objective: Real-time detection of market cascades.
 * Method: Binance Futures WebSocket (!forceOrder@arr).
 * Insight: High liquidations = Bottom is near (or bounce). 
 */

const WebSocket = require('ws');
const EventEmitter = require('events');

class LiquidationStream extends EventEmitter {
    constructor() {
        super();
        this.endpoint = 'wss://fstream.binance.com/ws/!forceOrder@arr';
        this.ws = null;
        this.totalLiqLastMinute = 0;
        this.monitorInterval = null;
    }

    connect() {
        console.log('🌊 [Liquidation] Connecting to Binance Futures Stream...');
        this.ws = new WebSocket(this.endpoint);

        this.ws.on('open', () => {
            console.log('   ✅ [Liquidation] Stream Connected.');
        });

        this.ws.on('message', (data) => {
            try {
                const event = JSON.parse(data);
                // event.o = order info
                // event.o.q = quantity, event.o.p = price
                // event.o.S = side (SELL/BUY)
                if (event.e === 'forceOrder') {
                    const usdValue = parseFloat(event.o.p) * parseFloat(event.o.q);
                    this.totalLiqLastMinute += usdValue;

                    if (usdValue > 500000) { // $500k single nuke
                        console.log(`   💥 REKT: ${event.o.s} Liquidated $${Math.round(usdValue).toLocaleString()}`);
                        this.emit('big_rekt', { symbol: event.o.s, value: usdValue, side: event.o.S });
                    }
                }
            } catch (e) {
                // partial json parse error ignore
            }
        });

        this.monitorInterval = setInterval(() => {
            if (this.totalLiqLastMinute > 0) {
                // console.log(`   🌊 Total 1m Liqs: $${Math.round(this.totalLiqLastMinute).toLocaleString()}`);
                this.totalLiqLastMinute = 0;
            }
        }, 60000);
    }
}

module.exports = new LiquidationStream();
