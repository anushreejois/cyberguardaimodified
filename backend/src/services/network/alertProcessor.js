const fs = require('fs').promises;
const path = require('path');
const csv = require('csv-parser');
const { createReadStream } = require('fs');

class AlertProcessor {
    constructor() {
        this.threatData = new Map();
        this.activeAlerts = new Map();
        this.alertHistory = [];
        this.severityWeights = {
            'malware': 9,
            'phishing': 8,
            'botnet': 7,
            'suspicious': 5,
            'anomaly': 4,
            'info': 2
        };
    }

    // Generate unique alert ID
    generateAlertId() {
        return `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    // Calculate threat severity based on type and confidence
    calculateSeverity(type, confidence) {
        const baseScore = this.severityWeights[type.toLowerCase()] || 3;
        const confidenceMultiplier = confidence / 100;
        const finalScore = Math.round(baseScore * confidenceMultiplier);
        
        // Classify based on industry standards
        if (finalScore >= 8) return { level: 'critical', score: finalScore, color: '#DC2626' };
        if (finalScore >= 6) return { level: 'high', score: finalScore, color: '#EA580C' };
        if (finalScore >= 4) return { level: 'medium', score: finalScore, color: '#D97706' };
        return { level: 'low', score: finalScore, color: '#059669' };
    }

    // Initialize and load CSV threat data with fallback to mock data
    async initializeThreatData() {
        try {
            console.log('🔄 Loading CSV threat data...');
            
            // CORRECTED PATH - Go up to project root, then to frontend
            const csvPath = path.join(__dirname, '../../../../frontend/src/assets/data/datasets/threat data set/threat data set');
            let csvLoaded = 0;
            
            try {
                // Check if directory exists
                console.log(`📂 Checking directory: ${csvPath}`);
                await fs.access(csvPath);
                console.log(`📂 Directory exists! Looking for CSV files...`);
                
                const threatFiles = await this.findThreatCSVFiles(csvPath);
                console.log(`📁 Found ${threatFiles.length} CSV files`);
                
                if (threatFiles.length > 0) {
                    for (const file of threatFiles) {
                        console.log(`📄 Processing: ${path.basename(file)}`);
                        await this.loadThreatCSV(file);
                        csvLoaded++;
                    }
                    console.log(`📊 CSV Data: Loaded ${this.threatData.size} threats from ${csvLoaded} files`);
                } else {
                    console.log('⚠️ No CSV files found in directory');
                }
            } catch (csvError) {
                console.log('⚠️ CSV loading failed:', csvError.message);
                console.log('📂 Directory not found or no access to CSV files');
                console.log(`🔍 Attempted path: ${csvPath}`);
            }
            
            // Fallback to mock data if no CSV data loaded
            if (this.threatData.size === 0) {
                console.log('🎭 Fallback: Loading mock threat data for testing...');
                this.createMockThreatData();
                console.log(`✅ Mock Data: Loaded ${this.threatData.size} threat indicators`);
            }
            
            console.log(`🎯 Total threat indicators ready: ${this.threatData.size}`);
            return true;
            
        } catch (error) {
            console.error('❌ Error initializing threat data:', error);
            // Final fallback
            console.log('🎭 Final Fallback: Loading mock threat data...');
            this.createMockThreatData();
            return true;
        }
    }

    // Find all CSV files in threat data directory
    async findThreatCSVFiles(directory) {
        const files = [];
        try {
            console.log(`🔍 Scanning directory: ${directory}`);
            const items = await fs.readdir(directory, { withFileTypes: true });
            console.log(`📋 Found ${items.length} items in directory`);
            
            for (const item of items) {
                const fullPath = path.join(directory, item.name);
                
                if (item.isDirectory()) {
                    console.log(`📁 Scanning subdirectory: ${item.name}`);
                    // Recursively search subdirectories
                    const subFiles = await this.findThreatCSVFiles(fullPath);
                    files.push(...subFiles);
                } else if (item.name.toLowerCase().endsWith('.csv')) {
                    files.push(fullPath);
                    console.log(`🔍 Found CSV: ${item.name}`);
                } else {
                    console.log(`📄 Skipping non-CSV file: ${item.name}`);
                }
            }
        } catch (error) {
            console.error('❌ Error reading directory:', directory, error.message);
        }
        
        return files;
    }

    // Load and parse CSV threat data
    async loadThreatCSV(filePath) {
        return new Promise((resolve, reject) => {
            const threats = [];
            let rowCount = 0;
            let validCount = 0;
            
            console.log(`📤 Opening CSV stream for: ${path.basename(filePath)}`);
            
            createReadStream(filePath)
                .pipe(csv())
                .on('data', (row) => {
                    rowCount++;
                    const threat = this.normalizeCSVRow(row);
                    if (threat) {
                        threats.push(threat);
                        validCount++;
                        this.threatData.set(threat.indicator, threat);
                    }
                    
                    // Log progress every 100 rows
                    if (rowCount % 100 === 0) {
                        console.log(`📊 Processing row ${rowCount}, valid threats: ${validCount}`);
                    }
                })
                .on('end', () => {
                    console.log(`📄 Loaded ${validCount} valid threats from ${rowCount} rows in ${path.basename(filePath)}`);
                    resolve(threats);
                })
                .on('error', (error) => {
                    console.error(`❌ Error parsing CSV file ${filePath}:`, error.message);
                    reject(error);
                });
        });
    }

    // Normalize CSV data to standard threat format
    normalizeCSVRow(row) {
        try {
            // Handle different CSV column formats - flexible parsing
            const indicator = row.ip || row.domain || row.url || row.hash || row.indicator || 
                             row.IP || row.Domain || row.URL || row.Hash || row.Indicator ||
                             row.ioc || row.IOC || row.value || row.Value;
            
            const type = row.type || row.threat_type || row.category || row.Type || 
                        row.ThreatType || row.Category || row.malware_family ||
                        row.threat || row.Threat || 'suspicious';
            
            const source = row.source || row.feed || row.Source || row.Feed || 
                          row.provider || row.Provider || 'csv-import';
            
            const confidence = parseFloat(row.confidence || row.score || row.Confidence || 
                                        row.Score || row.reliability || row.Reliability ||
                                        Math.floor(Math.random() * 30) + 70);
            
            const description = row.description || row.details || row.Description || 
                               row.Details || row.comment || row.Comment ||
                               `${type} threat detected: ${indicator}`;
            
            if (!indicator || indicator.trim() === '') {
                return null; // Skip invalid rows
            }

            // Clean and validate indicator
            const cleanIndicator = indicator.toLowerCase().trim();
            
            // Skip obviously invalid indicators
            if (cleanIndicator.length < 3 || cleanIndicator === 'null' || cleanIndicator === 'undefined') {
                return null;
            }

            return {
                id: this.generateAlertId(),
                indicator: cleanIndicator,
                type: type.toLowerCase(),
                source,
                confidence: Math.min(Math.max(confidence, 1), 100), // Ensure confidence is between 1-100
                description,
                severity: this.calculateSeverity(type, confidence),
                timestamp: new Date().toISOString(),
                status: 'active',
                recommendation: this.generateRecommendation({ type: type.toLowerCase() })
            };
        } catch (error) {
            console.error('❌ Error normalizing CSV row:', error.message);
            return null;
        }
    }

    // Create mock threat data for testing and fallback
    createMockThreatData() {
        const mockThreats = [
            { indicator: 'malicious-domain.com', type: 'malware', confidence: 95 },
            { indicator: '192.168.1.100', type: 'botnet', confidence: 80 },
            { indicator: 'phishing-site.net', type: 'phishing', confidence: 90 },
            { indicator: 'suspicious-url.com', type: 'suspicious', confidence: 70 },
            { indicator: 'badactor.evil', type: 'malware', confidence: 85 },
            { indicator: 'fake-bank.phish', type: 'phishing', confidence: 92 },
            { indicator: '10.0.0.50', type: 'botnet', confidence: 88 },
            { indicator: 'malware-dropper.org', type: 'malware', confidence: 94 },
            { indicator: 'credential-stealer.site', type: 'phishing', confidence: 87 },
            { indicator: 'suspicious-download.net', type: 'suspicious', confidence: 75 },
            { indicator: 'trojan-host.dark', type: 'malware', confidence: 89 },
            { indicator: 'fake-update.com', type: 'phishing', confidence: 83 },
            { indicator: '172.16.0.100', type: 'anomaly', confidence: 65 },
            { indicator: 'crypto-mining.evil', type: 'malware', confidence: 91 },
            { indicator: 'scam-lottery.fake', type: 'phishing', confidence: 86 }
        ];

        mockThreats.forEach(threat => {
            const threatInfo = {
                id: this.generateAlertId(),
                indicator: threat.indicator,
                type: threat.type,
                source: 'mock-intelligence-feed',
                confidence: threat.confidence,
                description: `${threat.type} threat detected: ${threat.indicator}`,
                severity: this.calculateSeverity(threat.type, threat.confidence),
                timestamp: new Date().toISOString(),
                status: 'active',
                recommendation: this.generateRecommendation({ type: threat.type })
            };
            
            this.threatData.set(threat.indicator, threatInfo);
        });
    }

    // Generate security recommendations
    generateRecommendation(threat) {
        const recommendations = {
            'malware': 'Immediately block this indicator and run full system scan',
            'phishing': 'Block domain/URL and notify users about potential phishing',
            'botnet': 'Block C&C communication and investigate infected systems',
            'suspicious': 'Monitor closely and gather additional intelligence',
            'anomaly': 'Investigate unusual activity patterns',
            'info': 'Log for threat intelligence and monitoring'
        };
        
        return recommendations[threat.type] || 'Review and take appropriate action based on threat level';
    }

    // Process real-time threat detection
    async processThreatAlert(indicator, context = {}) {
        const threatInfo = this.threatData.get(indicator.toLowerCase());
        
        if (!threatInfo) {
            return null; // Not a known threat
        }

        // Create new alert
        const alert = {
            ...threatInfo,
            detectedAt: new Date().toISOString(),
            context,
            source: threatInfo.source,
            recommendation: this.generateRecommendation(threatInfo)
        };

        // Store active alert
        this.activeAlerts.set(alert.id, alert);
        this.alertHistory.push({ ...alert, action: 'created' });

        console.log(`🚨 ALERT GENERATED: ${alert.severity.level.toUpperCase()} - ${alert.type}`);
        
        return alert;
    }

    // Get all active alerts
    getActiveAlerts(filters = {}) {
        let alerts = Array.from(this.activeAlerts.values());
        
        // Apply filters
        if (filters.severity) {
            alerts = alerts.filter(alert => alert.severity.level === filters.severity);
        }
        
        if (filters.type) {
            alerts = alerts.filter(alert => alert.type === filters.type);
        }
        
        if (filters.limit) {
            alerts = alerts.slice(0, filters.limit);
        }
        
        // Sort by severity score (highest first)
        return alerts.sort((a, b) => b.severity.score - a.severity.score);
    }

    // Get alert statistics
    getAlertStats() {
        const alerts = Array.from(this.activeAlerts.values());
        
        const stats = {
            total: alerts.length,
            critical: alerts.filter(a => a.severity.level === 'critical').length,
            high: alerts.filter(a => a.severity.level === 'high').length,
            medium: alerts.filter(a => a.severity.level === 'medium').length,
            low: alerts.filter(a => a.severity.level === 'low').length,
            byType: {},
            recentActivity: this.alertHistory.slice(-10)
        };
        
        // Count by threat type
        alerts.forEach(alert => {
            stats.byType[alert.type] = (stats.byType[alert.type] || 0) + 1;
        });
        
        return stats;
    }

    // Update alert status
    updateAlertStatus(alertId, status) {
        const alert = this.activeAlerts.get(alertId);
        if (!alert) return null;
        
        alert.status = status;
        alert.updatedAt = new Date().toISOString();
        
        this.alertHistory.push({ ...alert, action: `status_changed_to_${status}` });
        
        return alert;
    }
}

// Export singleton instance
const alertProcessor = new AlertProcessor();
module.exports = alertProcessor;
