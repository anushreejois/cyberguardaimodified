const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);

class ConnectionMonitor {
    constructor() {
        this.activeConnections = new Map();
        this.connectionHistory = [];
        this.isMonitoring = false;
        this.monitoringInterval = null;
        this.stats = {
            total: 0,
            established: 0,
            listening: 0,
            timeWait: 0,
            byProtocol: {},
            byPort: {},
            lastUpdate: new Date().toISOString()
        };
    }

    // Start connection monitoring
    startMonitoring(intervalMs = 5000) {
        if (this.isMonitoring) {
            console.log('🔄 Connection monitoring already active');
            return;
        }

        console.log('🚀 Starting connection monitoring...');
        this.isMonitoring = true;
        
        // Initial scan
        this.scanConnections();
        
        // Set up periodic scanning
        this.monitoringInterval = setInterval(() => {
            this.scanConnections();
        }, intervalMs);
    }

    // Stop connection monitoring
    stopMonitoring() {
        if (!this.isMonitoring) {
            return;
        }

        console.log('🛑 Stopping connection monitoring...');
        this.isMonitoring = false;
        
        if (this.monitoringInterval) {
            clearInterval(this.monitoringInterval);
            this.monitoringInterval = null;
        }
    }

    // Scan current network connections
    async scanConnections() {
        try {
            const connections = await this.getCurrentConnections();
            
            // Update active connections
            this.activeConnections.clear();
            connections.forEach(conn => {
                const key = `${conn.localAddress}:${conn.localPort}-${conn.remoteAddress}:${conn.remotePort}-${conn.protocol}`;
                this.activeConnections.set(key, {
                    ...conn,
                    id: key,
                    lastSeen: new Date().toISOString(),
                    duration: this.calculateDuration(conn)
                });
            });

            // Update statistics
            this.updateStats();
            
            console.log(`📊 Active connections: ${this.activeConnections.size}`);
            
        } catch (error) {
            console.error('❌ Error scanning connections:', error.message);
        }
    }

    // Get current network connections (cross-platform)
    async getCurrentConnections() {
        const platform = process.platform;
        let command;
        
        switch (platform) {
            case 'win32':
                command = 'netstat -ano';
                return await this.parseWindowsNetstat(command);
            case 'linux':
            case 'darwin':
                command = 'netstat -tuln';
                return await this.parseUnixNetstat(command);
            default:
                // Fallback to mock data for unsupported platforms
                return this.generateMockConnections();
        }
    }

    // Parse Windows netstat output
    async parseWindowsNetstat(command) {
        try {
            const { stdout } = await execAsync(command);
            const connections = [];
            const lines = stdout.split('\n');
            
            for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed || trimmed.includes('Active') || trimmed.includes('Proto')) {
                    continue;
                }
                
                const parts = trimmed.split(/\s+/);
                if (parts.length >= 4) {
                    const protocol = parts[0].toLowerCase();
                    const localAddr = parts[1].split(':');
                    const remoteAddr = parts[2].split(':');
                    const state = parts[3] || 'UNKNOWN';
                    
                    connections.push({
                        protocol,
                        localAddress: localAddr[0] || '0.0.0.0',
                        localPort: parseInt(localAddr[localAddr.length - 1]) || 0,
                        remoteAddress: remoteAddr[0] || '0.0.0.0',
                        remotePort: parseInt(remoteAddr[remoteAddr.length - 1]) || 0,
                        state: state.toUpperCase(),
                        pid: parts[4] || 'unknown',
                        timestamp: new Date().toISOString()
                    });
                }
            }
            
            return connections;
            
        } catch (error) {
            console.log('⚠️ Windows netstat failed, using mock data');
            return this.generateMockConnections();
        }
    }

    // Parse Unix/Linux netstat output
    async parseUnixNetstat(command) {
        try {
            const { stdout } = await execAsync(command);
            const connections = [];
            const lines = stdout.split('\n');
            
            for (const line of lines) {
                const trimmed = line.trim();
                if (!trimmed || trimmed.includes('Active') || trimmed.includes('Proto')) {
                    continue;
                }
                
                const parts = trimmed.split(/\s+/);
                if (parts.length >= 4) {
                    const protocol = parts[0].toLowerCase();
                    const localAddr = parts[3].split(':');
                    const remoteAddr = parts[4] ? parts[4].split(':') : ['0.0.0.0', '0'];
                    const state = parts[5] || 'LISTEN';
                    
                    connections.push({
                        protocol,
                        localAddress: localAddr[0] || '0.0.0.0',
                        localPort: parseInt(localAddr[localAddr.length - 1]) || 0,
                        remoteAddress: remoteAddr[0] || '0.0.0.0',
                        remotePort: parseInt(remoteAddr[remoteAddr.length - 1]) || 0,
                        state: state.toUpperCase(),
                        pid: 'unknown',
                        timestamp: new Date().toISOString()
                    });
                }
            }
            
            return connections;
            
        } catch (error) {
            console.log('⚠️ Unix netstat failed, using mock data');
            return this.generateMockConnections();
        }
    }

    // Generate realistic mock connections for testing
    generateMockConnections() {
        const mockConnections = [
            {
                protocol: 'tcp',
                localAddress: '127.0.0.1',
                localPort: 3000,
                remoteAddress: '0.0.0.0',
                remotePort: 0,
                state: 'LISTENING',
                pid: '1234',
                timestamp: new Date().toISOString()
            },
            {
                protocol: 'tcp',
                localAddress: '127.0.0.1',
                localPort: 5000,
                remoteAddress: '0.0.0.0',
                remotePort: 0,
                state: 'LISTENING',
                pid: '5678',
                timestamp: new Date().toISOString()
            },
            {
                protocol: 'tcp',
                localAddress: '192.168.1.100',
                localPort: 54321,
                remoteAddress: '142.250.191.78',
                remotePort: 443,
                state: 'ESTABLISHED',
                pid: '9012',
                timestamp: new Date().toISOString()
            },
            {
                protocol: 'tcp',
                localAddress: '192.168.1.100',
                localPort: 54322,
                remoteAddress: '151.101.1.140',
                remotePort: 80,
                state: 'ESTABLISHED',
                pid: '3456',
                timestamp: new Date().toISOString()
            },
            {
                protocol: 'udp',
                localAddress: '127.0.0.1',
                localPort: 53,
                remoteAddress: '0.0.0.0',
                remotePort: 0,
                state: 'LISTENING',
                pid: '7890',
                timestamp: new Date().toISOString()
            },
            {
                protocol: 'tcp',
                localAddress: '192.168.1.100',
                localPort: 54323,
                remoteAddress: '13.107.42.14',
                remotePort: 443,
                state: 'TIME_WAIT',
                pid: '0',
                timestamp: new Date().toISOString()
            }
        ];

        // Add some random variations
        const additionalConnections = [];
        for (let i = 0; i < 5; i++) {
            const port = 50000 + Math.floor(Math.random() * 10000);
            const remoteIP = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
            
            additionalConnections.push({
                protocol: Math.random() > 0.5 ? 'tcp' : 'udp',
                localAddress: '192.168.1.100',
                localPort: port,
                remoteAddress: remoteIP,
                remotePort: Math.random() > 0.5 ? 80 : 443,
                state: ['ESTABLISHED', 'TIME_WAIT', 'CLOSE_WAIT'][Math.floor(Math.random() * 3)],
                pid: Math.floor(Math.random() * 10000).toString(),
                timestamp: new Date().toISOString()
            });
        }

        return [...mockConnections, ...additionalConnections];
    }

    // Calculate connection duration
    calculateDuration(connection) {
        // For now, return a mock duration since we don't track connection start times
        const durations = ['2m 30s', '45s', '1h 15m', '30s', '5m 12s', '15m 45s'];
        return durations[Math.floor(Math.random() * durations.length)];
    }

    // Update connection statistics
    updateStats() {
        const connections = Array.from(this.activeConnections.values());
        
        this.stats = {
            total: connections.length,
            established: connections.filter(c => c.state === 'ESTABLISHED').length,
            listening: connections.filter(c => c.state === 'LISTENING').length,
            timeWait: connections.filter(c => c.state === 'TIME_WAIT').length,
            byProtocol: {},
            byPort: {},
            lastUpdate: new Date().toISOString()
        };

        // Count by protocol
        connections.forEach(conn => {
            this.stats.byProtocol[conn.protocol] = (this.stats.byProtocol[conn.protocol] || 0) + 1;
        });

        // Count by common ports
        const commonPorts = [80, 443, 22, 21, 25, 53, 110, 143, 993, 995, 3000, 5000, 8080];
        commonPorts.forEach(port => {
            const count = connections.filter(c => c.localPort === port || c.remotePort === port).length;
            if (count > 0) {
                this.stats.byPort[port] = count;
            }
        });
    }

    // Get current connections
    getConnections(filters = {}) {
        let connections = Array.from(this.activeConnections.values());
        
        // Apply filters
        if (filters.protocol) {
            connections = connections.filter(c => c.protocol === filters.protocol.toLowerCase());
        }
        
        if (filters.state) {
            connections = connections.filter(c => c.state === filters.state.toUpperCase());
        }
        
        if (filters.port) {
            const port = parseInt(filters.port);
            connections = connections.filter(c => c.localPort === port || c.remotePort === port);
        }
        
        if (filters.limit) {
            connections = connections.slice(0, parseInt(filters.limit));
        }
        
        return connections.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }

    // Get connection statistics
    getStats() {
        return {
            ...this.stats,
            isMonitoring: this.isMonitoring,
            uptime: this.isMonitoring ? 'Active' : 'Stopped'
        };
    }
}

// Export singleton instance
const connectionMonitor = new ConnectionMonitor();
module.exports = connectionMonitor;
