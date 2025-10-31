// Stock Market Widget Module

class StockWidget {
    constructor() {
        this.stockContainer = document.getElementById('stock-widget');
        this.updateInterval = 60000; // Update every 60 seconds
        this.init();
    }

    init() {
        if (!this.stockContainer) {
            console.warn('Stock widget container not found');
            return;
        }

        this.showLoading();
        this.fetchStockData();

        // Update data periodically
        setInterval(() => this.fetchStockData(), this.updateInterval);
    }

    showLoading() {
        this.stockContainer.innerHTML = `
            <div class="widget-loading">
                <span class="loading-spinner">⏳</span>
                <span>Lade Börsenkurse...</span>
            </div>
        `;
    }

    async fetchStockData() {
        try {
            // Using Alpha Vantage API (free tier available)
            // Note: You need to get a free API key from https://www.alphavantage.co/support/#api-key

            // For demo purposes, we'll show simulated data
            // In production, replace with actual API calls
            this.showDemoStockData();

            // Example of real API call (uncomment and add your API key):
            /*
            const apiKey = 'YOUR_ALPHA_VANTAGE_API_KEY';

            const [nasdaqResponse, daxResponse] = await Promise.all([
                fetch(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=NDAQ&apikey=${apiKey}`),
                fetch(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=DAX&apikey=${apiKey}`)
            ]);

            const nasdaqData = await nasdaqResponse.json();
            const daxData = await daxResponse.json();

            this.displayStockData(nasdaqData, daxData);
            */
        } catch (error) {
            console.error('Error fetching stock data:', error);
            this.showDemoStockData();
        }
    }

    showDemoStockData() {
        // Simulate real-time stock data with random fluctuations
        const now = new Date();
        const timeString = now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });

        // Base values with small random changes
        const nasdaqBase = 16850;
        const daxBase = 15800;

        const nasdaqPrice = (nasdaqBase + (Math.random() - 0.5) * 100).toFixed(2);
        const daxPrice = (daxBase + (Math.random() - 0.5) * 50).toFixed(2);

        const nasdaqChange = ((Math.random() - 0.5) * 2).toFixed(2);
        const daxChange = ((Math.random() - 0.5) * 1.5).toFixed(2);

        const nasdaqPercent = ((nasdaqChange / nasdaqPrice) * 100).toFixed(2);
        const daxPercent = ((daxChange / daxPrice) * 100).toFixed(2);

        this.displayStockUI({
            nasdaq: {
                price: nasdaqPrice,
                change: nasdaqChange,
                percent: nasdaqPercent
            },
            dax: {
                price: daxPrice,
                change: daxChange,
                percent: daxPercent
            },
            time: timeString,
            isDemo: true
        });
    }

    displayStockUI(data) {
        const nasdaqTrend = parseFloat(data.nasdaq.change) >= 0 ? '📈' : '📉';
        const daxTrend = parseFloat(data.dax.change) >= 0 ? '📈' : '📉';

        const nasdaqClass = parseFloat(data.nasdaq.change) >= 0 ? 'positive' : 'negative';
        const daxClass = parseFloat(data.dax.change) >= 0 ? 'positive' : 'negative';

        this.stockContainer.innerHTML = `
            <div class="stock-content">
                <div class="stock-item">
                    <div class="stock-header">
                        <span class="stock-name">NASDAQ</span>
                        <span class="stock-trend">${nasdaqTrend}</span>
                    </div>
                    <div class="stock-price">${this.formatNumber(data.nasdaq.price)}</div>
                    <div class="stock-change ${nasdaqClass}">
                        ${data.nasdaq.change >= 0 ? '+' : ''}${data.nasdaq.change}
                        (${data.nasdaq.percent >= 0 ? '+' : ''}${data.nasdaq.percent}%)
                    </div>
                </div>

                <div class="stock-divider"></div>

                <div class="stock-item">
                    <div class="stock-header">
                        <span class="stock-name">DAX</span>
                        <span class="stock-trend">${daxTrend}</span>
                    </div>
                    <div class="stock-price">${this.formatNumber(data.dax.price)}</div>
                    <div class="stock-change ${daxClass}">
                        ${data.dax.change >= 0 ? '+' : ''}${data.dax.change}
                        (${data.dax.percent >= 0 ? '+' : ''}${data.dax.percent}%)
                    </div>
                </div>

                <div class="stock-footer">
                    <span class="stock-time">Aktualisiert: ${data.time}</span>
                    ${data.isDemo ? '<span class="api-hint">💡 Demo-Daten - API-Key für Echtzeit</span>' : ''}
                </div>
            </div>
        `;
    }

    formatNumber(num) {
        return parseFloat(num).toLocaleString('de-DE', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    showError(message) {
        this.stockContainer.innerHTML = `
            <div class="widget-error">
                <span>⚠️</span>
                <span>${message}</span>
            </div>
        `;
    }
}

// Initialize stock widget when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.stockWidget = new StockWidget();
});
