
# SUI: Linux Server Monitoring

Automated health checks for Ubuntu and Rocky Linux virtual machines running on VMware, built with Bash, systemd and cron.

## Objectives

- Automate Linux server monitoring
- Track system resource usage
- Verify critical systemd services
- Generate timestamped health reports
- Simplify infrastructure troubleshooting

## Features

| Check | Description |
|---|---|
| CPU | Utilization and system load |
| Memory | Used and available RAM |
| Disk | Filesystem usage and free space |
| Services | Status of critical systemd services |
| Reports | Hostname, OS, resource usage, service status and timestamp |

## Architecture

```mermaid
flowchart TD
    A[VMware] --> B[Ubuntu VM]
    A --> C[Rocky Linux VM]
    B --> D[Bash monitoring scripts]
    C --> D
    D --> E[Health reports]
```

## Project Structure

```
sui-linux-server-monitoring/
├── README.md
├── LICENSE
├── .gitignore
├── config/
│   └── monitoring.conf.example
├── docs/
│   ├── architecture.md
│   └── installation.md
├── reports/
│   └── sample_report.txt
├── screenshots/
└── scripts/
    ├── monitor.sh
    ├── cpu_check.sh
    ├── memory_check.sh
    ├── disk_check.sh
    ├── services_check.sh
    └── generate_report.sh
```

## Getting Started

```bash
git clone <repository-url>
cd sui-linux-server-monitoring
chmod +x scripts/*.sh
./scripts/monitor.sh
```

See [the installation guide](docs/installation.md) for configuration and scheduling.

## Skills Demonstrated

Linux administration · Bash automation · systemd · VMware virtualization · Infrastructure monitoring · Troubleshooting · Reporting

## Author

**Jean Marie Vianney**, DevOps / Linux System Administration
