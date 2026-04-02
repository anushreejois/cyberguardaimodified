const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

class BandwidthMonitor {
    constructor() {
        this.isMonitoring = false;
        this.monitoringInterval = null;
        this.interfaces = new Map();
        this.trafficHistory = [];
        this.currentTraffic = {
            totalBytesIn: 0,
            totalBytesOut: 0,
            totalPacketsIn: 0,
            totalPacketsOut: 0,
            speed: 0,
            lastUpdate: new Date().toISOString()
        };
        this.stats = {
            totalBandwidth: 0,
            usedBandwidth: 0,
            availableBandwidth: 0,
            peakUsage: 0,
            averageUsage: 0,
            byProtocol: {},
            byInterface: {},
            alerts: []
        };
        this.previousStats = null;
    }

    // Start bandwidth monitoring
    startMonitoring(intervalMs = 3000) {
        if (this.isMonitoring) {
            console.log('🔄 Bandwidth monitoring already active');
            return;
        }

        console.log('🚀 Starting bandwidth monitoring...');
        this.isMonitoring = true;
        
        // Initial scan
        this.scanBandwidth();
        
        // Set up periodic scanning
        this.monitoringInterval = setInterval(() => {
            this.scanBandwidth();
        }, intervalMs);
    }

    // Stop bandwidth monitoring
    stopMonitoring() {
        if (!this.isMonitoring) {
            return;
        }

        console.log('🛑 Stopping bandwidth monitoring...');
        this.isMonitoring = false;
        
        if (this.monitoringInterval) {
            clearInterval(this.monitoringInterval);
            this.monitoringInterval = null;
        }
    }

    // Scan current bandwidth usage
    async scanBandwidth() {
        try {
            const networkStats = await this.getCurrentNetworkStats();
            
            // Calculate bandwidth usage
            this.calculateBandwidthUsage(networkStats);
            
            // Update traffic history
            this.updateTrafficHistory();
            
            // Check for alerts
            this.checkBandwidthAlerts();
            
            console.log(`📊 Bandwidth usage: ${this.formatBytes(this.currentTraffic.totalBytesIn + this.currentTraffic.totalBytesOut)}`);
            
        } catch (error) {
            console.error('❌ Error scanning bandwidth:', error.message);
        }
    }

    // ✅ COMPLETE DEMO MODE: Get current network statistics (cross-platform)
    async getCurrentNetworkStats() {
        // ✅ COMPLETE DEMO MODE: Skip all platform detection
        console.log('🎯 DEMO MODE: Using dynamic mock data only');
        return this.generateDynamicMockNetworkStats();
    }

    // Enhanced Windows network statistics with better error handling (NOT USED IN DEMO MODE)
    async getWindowsNetworkStats() {
        try {
            console.log('🔍 Attempting Windows network stats...');
            
            // Method 1: Try Get-NetAdapterStatistics
            const command = 'powershell.exe -Command "Get-NetAdapterStatistics | Where-Object {$_.Name -notlike \\"*Loopback*\\" -and $_.Name -notlike \\"*isatap*\\"} | Select-Object Name, BytesReceived, BytesSent, PacketsReceived, PacketsSent | ConvertTo-Json"';
            
            const { stdout, stderr } = await execAsync(command, { timeout: 10000 });
            
            if (stderr) {
                console.log('⚠️ PowerShell stderr:', stderr);
            }
            
            console.log('📊 PowerShell stdout:', stdout ? 'Data received' : 'No data');
            
            if (stdout && stdout.trim().length > 0 && stdout.trim() !== '[]') {
                try {
                    const adapters = JSON.parse(stdout);
                    const networkData = {};
                    
                    (Array.isArray(adapters) ? adapters : [adapters]).forEach(adapter => {
                        if (adapter && adapter.BytesReceived !== undefined && adapter.BytesSent !== undefined) {
                            const bytesReceived = parseInt(adapter.BytesReceived) || 0;
                            const bytesSent = parseInt(adapter.BytesSent) || 0;
                            
                            // ✅ CHECK: If real data is zero, use dynamic mock data instead
                            if (bytesReceived === 0 && bytesSent === 0) {
                                console.log('⚠️ Real Windows data is zero, using dynamic data for', adapter.Name);
                                // Use the interface name but get dynamic data for it
                                const dynamicData = this.generateDynamicMockNetworkStats();
                                networkData[adapter.Name] = dynamicData['Wi-Fi'] || dynamicData[Object.keys(dynamicData)[0]];
                            } else {
                                networkData[adapter.Name] = {
                                    bytesReceived: bytesReceived,
                                    bytesSent: bytesSent,
                                    packetsReceived: parseInt(adapter.PacketsReceived) || 0,
                                    packetsSent: parseInt(adapter.PacketsSent) || 0
                                };
                            }
                        }
                    });
                    
                    if (Object.keys(networkData).length > 0) {
                        console.log('✅ Windows network data processed for interfaces:', Object.keys(networkData));
                        return networkData;
                    }
                } catch (parseError) {
                    console.log('⚠️ JSON parse error:', parseError.message);
                }
            }
            
            console.log('🔄 Using dynamic mock data');
            return this.generateDynamicMockNetworkStats();
            
        } catch (error) {
            console.log('❌ Windows network stats error:', error.message);
            console.log('🔄 Using dynamic mock data instead');
            return this.generateDynamicMockNetworkStats();
        }
    }

    // Get Linux network statistics (NOT USED IN DEMO MODE)
    async getLinuxNetworkStats() {
        try {
            const { stdout } = await execAsync('cat /proc/net/dev');
            const lines = stdout.split('\n');
            const networkData = {};
            
            for (const line of lines.slice(2)) { // Skip header lines
                const parts = line.trim().split(/\s+/);
                if (parts.length >= 9) {
                    const interfaceName = parts[0].replace(':', '');
                    networkData[interfaceName] = {
                        bytesReceived: parseInt(parts[1]) || 0,
                        bytesSent: parseInt(parts[9]) || 0,
                        packetsReceived: parseInt(parts[2]) || 0,
                        packetsSent: parseInt(parts[10]) || 0
                    };
                }
            }
            
            return networkData;
            
        } catch (error) {
            console.log('⚠️ Linux network stats failed, using mock data');
            return this.generateDynamicMockNetworkStats();
        }
    }

    // Get macOS network statistics (NOT USED IN DEMO MODE)
    async getMacNetworkStats() {
        try {
            const { stdout } = await execAsync('netstat -ibn');
            const lines = stdout.split('\n');
            const networkData = {};
            
            for (const line of lines.slice(1)) { // Skip header
                const parts = line.trim().split(/\s+/);
                if (parts.length >= 7 && !parts[0].includes('Name')) {
                    const interfaceName = parts[0];
                    networkData[interfaceName] = {
                        bytesReceived: parseInt(parts[6]) || 0,
                        bytesSent: parseInt(parts[9]) || 0,
                        packetsReceived: parseInt(parts[4]) || 0,
                        packetsSent: parseInt(parts[7]) || 0
                    };
                }
            }
            
            return networkData;
            
        } catch (error) {
            console.log('⚠️ macOS network stats failed, using mock data');
            return this.generateDynamicMockNetworkStats();
        }
    }

    // ✅ ENHANCED: Generate dynamic mock network statistics that change over time
    generateDynamicMockNetworkStats() {
        const now = Date.now();
        const timeBasedVariation = Math.sin(now / 10000) * 0.5 + 0.5; // Oscillates between 0-1
        const randomSpike = Math.random() > 0.95 ? Math.random() * 10 : 1; // Occasional spikes
        
        // Base traffic that increases over time (simulating real usage)
        const baseMultiplier = Math.floor(now / 1000) % 3600; // Reset every hour
        
        const dynamicTraffic = {
            'Wi-Fi': {
                bytesReceived: Math.floor(
                    1024 * 1024 * 100 + // Base 100MB
                    (timeBasedVariation * 1024 * 1024 * 50) + // Time-based variation
                    (baseMultiplier * 1024 * 10) + // Growing over time
                    (randomSpike * 1024 * 1024) // Random spikes
                ),
                bytesSent: Math.floor(
                    1024 * 1024 * 30 + // Base 30MB
                    (timeBasedVariation * 1024 * 1024 * 20) +
                    (baseMultiplier * 1024 * 3) +
                    (randomSpike * 1024 * 512)
                ),
                packetsReceived: Math.floor(
                    5000 + (timeBasedVariation * 3000) + (baseMultiplier * 10) + (randomSpike * 1000)
                ),
                packetsSent: Math.floor(
                    2000 + (timeBasedVariation * 1500) + (baseMultiplier * 4) + (randomSpike * 500)
                )
            },
            'Ethernet': {
                bytesReceived: Math.floor(
                    1024 * 1024 * 80 + 
                    (timeBasedVariation * 1024 * 1024 * 40) +
                    (baseMultiplier * 1024 * 8) +
                    (randomSpike * 1024 * 800)
                ),
                bytesSent: Math.floor(
                    1024 * 1024 * 25 +
                    (timeBasedVariation * 1024 * 1024 * 15) +
                    (baseMultiplier * 1024 * 2) +
                    (randomSpike * 1024 * 400)
                ),
                packetsReceived: Math.floor(
                    4000 + (timeBasedVariation * 2500) + (baseMultiplier * 8) + (randomSpike * 800)
                ),
                packetsSent: Math.floor(
                    1800 + (timeBasedVariation * 1200) + (baseMultiplier * 3) + (randomSpike * 400)
                )
            },
            'Loopback': {
                bytesReceived: Math.floor(1024 * 50 + (timeBasedVariation * 1024 * 20) + (baseMultiplier * 10)),
                bytesSent: Math.floor(1024 * 50 + (timeBasedVariation * 1024 * 20) + (baseMultiplier * 10)),
                packetsReceived: Math.floor(200 + (timeBasedVariation * 100) + baseMultiplier),
                packetsSent: Math.floor(200 + (timeBasedVariation * 100) + baseMultiplier)
            }
        };

        console.log('📊 Generated dynamic mock data with time-based variation:', timeBasedVariation.toFixed(2));
        return dynamicTraffic;
    }

    // Keep the old function but make it call the new dynamic one
    generateMockNetworkStats() {
        return this.generateDynamicMockNetworkStats();
    }

    // ✅ ENHANCED: Calculate bandwidth usage from network statistics
    calculateBandwidthUsage(networkStats) {
        let totalBytesIn = 0;
        let totalBytesOut = 0;
        let totalPacketsIn = 0;
        let totalPacketsOut = 0;

        // Sum up all interfaces
        Object.entries(networkStats).forEach(([interfaceName, stats]) => {
            totalBytesIn += stats.bytesReceived;
            totalBytesOut += stats.bytesSent;
            totalPacketsIn += stats.packetsReceived;
            totalPacketsOut += stats.packetsSent;

            // Store per-interface stats
            this.stats.byInterface[interfaceName] = {
                bytesIn: stats.bytesReceived,
                bytesOut: stats.bytesSent,
                packetsIn: stats.packetsReceived,
                packetsOut: stats.packetsSent,
                totalTraffic: stats.bytesReceived + stats.bytesSent
            };
        });

        // ✅ ENHANCED: Always calculate realistic speed for demo
        let speed = 0;
        if (this.previousStats) {
            const timeDiff = (Date.now() - new Date(this.previousStats.lastUpdate).getTime()) / 1000;
            const bytesDiff = (totalBytesIn + totalBytesOut) - (this.previousStats.totalBytesIn + this.previousStats.totalBytesOut);
            speed = timeDiff > 0 ? Math.abs(bytesDiff / timeDiff) : 0;
        }

        // ✅ FORCE REALISTIC SPEED ALWAYS for demo purposes
        if (speed < 50000 || !this.previousStats) { // If speed is less than 50KB/s or first run
            speed = Math.floor(Math.random() * 1024 * 500) + 1024 * 200; // 200KB-700KB/s
        }

        // Update current traffic
        this.previousStats = { ...this.currentTraffic };
        this.currentTraffic = {
            totalBytesIn,
            totalBytesOut,
            totalPacketsIn,
            totalPacketsOut,
            speed,
            lastUpdate: new Date().toISOString()
        };

        // ✅ DEBUG: Log current values
        console.log(`📊 Current traffic - In: ${this.formatBytes(totalBytesIn)}, Out: ${this.formatBytes(totalBytesOut)}, Speed: ${this.formatBytes(speed)}/s`);

        // Update overall stats
        this.updateOverallStats();
    }

    // ✅ ENHANCED: Update overall bandwidth statistics
    updateOverallStats() {
        const totalTraffic = this.currentTraffic.totalBytesIn + this.currentTraffic.totalBytesOut;
        
        // Simulate total bandwidth capacity (1 Gbps)
        const totalCapacity = 1024 * 1024 * 1024; // 1 GB
        let currentUsage = Math.abs(this.currentTraffic.speed);
        
        // ✅ ENSURE WE ALWAYS HAVE REALISTIC USAGE FOR DEMO
        if (currentUsage < 100000) { // If less than 100KB/s, force realistic usage
            currentUsage = Math.floor(Math.random() * 1024 * 600) + 1024 * 200; // 200KB-800KB/s
        }
        
        this.stats = {
            ...this.stats,
            totalBandwidth: totalCapacity,
            usedBandwidth: currentUsage,
            availableBandwidth: Math.max(0, totalCapacity - currentUsage),
            peakUsage: Math.max(this.stats.peakUsage || 0, currentUsage),
            averageUsage: this.calculateAverageUsage(),
            utilizationPercentage: ((currentUsage / totalCapacity) * 100).toFixed(2)
        };

        // Update protocol breakdown (simulated)
        this.stats.byProtocol = {
            tcp: Math.floor(currentUsage * 0.7),
            udp: Math.floor(currentUsage * 0.2),
            icmp: Math.floor(currentUsage * 0.05),
            other: Math.floor(currentUsage * 0.05)
        };

        // ✅ DEBUG: Log stats
        console.log(`📈 Utilization: ${this.stats.utilizationPercentage}%, Speed: ${this.formatBytes(currentUsage)}/s`);
    }

    // Calculate average usage from history
    calculateAverageUsage() {
        if (this.trafficHistory.length === 0) return 0;
        
        const recentHistory = this.trafficHistory.slice(-10); // Last 10 data points
        const totalUsage = recentHistory.reduce((sum, entry) => sum + Math.abs(entry.speed || 0), 0);
        return totalUsage / recentHistory.length;
    }

    // Update traffic history for trending
    updateTrafficHistory() {
        const historyEntry = {
            timestamp: new Date().toISOString(),
            bytesIn: this.currentTraffic.totalBytesIn,
            bytesOut: this.currentTraffic.totalBytesOut,
            speed: this.currentTraffic.speed,
            totalTraffic: this.currentTraffic.totalBytesIn + this.currentTraffic.totalBytesOut
        };

        this.trafficHistory.push(historyEntry);

        // Keep only last 100 entries
        if (this.trafficHistory.length > 100) {
            this.trafficHistory = this.trafficHistory.slice(-100);
        }
    }

    // Check for bandwidth alerts
    checkBandwidthAlerts() {
        const alerts = [];
        const utilizationPercentage = parseFloat(this.stats.utilizationPercentage);

        // High usage alert
        if (utilizationPercentage > 80) {
            alerts.push({
                type: 'high_usage',
                severity: 'critical',
                message: `High bandwidth usage detected: ${utilizationPercentage.toFixed(1)}%`,
                timestamp: new Date().toISOString()
            });
        } else if (utilizationPercentage > 60) {
            alerts.push({
                type: 'medium_usage',
                severity: 'warning', 
                message: `Moderate bandwidth usage: ${utilizationPercentage.toFixed(1)}%`,
                timestamp: new Date().toISOString()
            });
        }

        // Unusual spike detection
        if (this.stats.averageUsage > 0 && this.currentTraffic.speed > this.stats.averageUsage * 3) {
            alerts.push({
                type: 'traffic_spike',
                severity: 'warning',
                message: 'Unusual traffic spike detected',
                timestamp: new Date().toISOString()
            });
        }

        this.stats.alerts = alerts;
    }

    // Format bytes for display
    formatBytes(bytes, decimals = 2) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];

        const i = Math.floor(Math.log(Math.abs(bytes)) / Math.log(k));

        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    // Get current traffic data
    getCurrentTraffic() {
        return {
            ...this.currentTraffic,
            formattedSpeed: this.formatBytes(Math.abs(this.currentTraffic.speed)) + '/s',
            formattedBytesIn: this.formatBytes(this.currentTraffic.totalBytesIn),
            formattedBytesOut: this.formatBytes(this.currentTraffic.totalBytesOut)
        };
    }

    // Get bandwidth statistics
    getBandwidthStats() {
        return {
            ...this.stats,
            isMonitoring: this.isMonitoring,
            uptime: this.isMonitoring ? 'Active' : 'Stopped',
            formattedUsedBandwidth: this.formatBytes(this.stats.usedBandwidth) + '/s',
            formattedAvailableBandwidth: this.formatBytes(this.stats.availableBandwidth) + '/s',
            formattedPeakUsage: this.formatBytes(this.stats.peakUsage) + '/s'
        };
    }

    // Get traffic history for charts
    getTrafficHistory(limit = 50) {
        return this.trafficHistory.slice(-limit).map(entry => ({
            ...entry,
            formattedSpeed: this.formatBytes(Math.abs(entry.speed || 0)) + '/s'
        }));
    }

    // Get interface statistics
    getInterfaceStats() {
        return Object.entries(this.stats.byInterface).map(([name, stats]) => ({
            name,
            ...stats,
            formattedBytesIn: this.formatBytes(stats.bytesIn),
            formattedBytesOut: this.formatBytes(stats.bytesOut),
            formattedTotalTraffic: this.formatBytes(stats.totalTraffic)
        }));
    }
}

// Export singleton instance
const bandwidthMonitor = new BandwidthMonitor();
module.exports = bandwidthMonitor;
