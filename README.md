Project title: sui-linux-server-monitoring/
Project structure 
├── README.md
├── scripts/
│   ├── monitor.sh
│   ├── cpu_check.sh
│   ├── memory_check.sh
│   ├── disk_check.sh
│   ├── services_check.sh
│   └── generate_report.sh
├── config/
│   └── monitoring.conf.example
├── docs/
│   ├── installation.md
│   └── architecture.md
├── reports/
│   └── sample_report.txt
├── screenshots/
├── .gitignore
└── LICENSEreadme
SUI - Linux Server Monitoring
Overview
SUI is a Linux infrastructure monitoring project focused on automating system health checks across Ubuntu and Rocky Linux virtual machines.

The infrastructure runs in a VMware virtualization environment.

Objectives
Automate Linux server monitoring
Monitor system resource utilization
Check critical systemd services
Generate system health reports
Simplify infrastructure troubleshooting
Infrastructure
Virtualization Platform:

VMware
Operating Systems:

Ubuntu Linux
Rocky Linux
Technologies
Linux
Bash
VMware
systemd
cron
Monitoring Features
CPU Monitoring
Monitor CPU utilization and system load.

Memory Monitoring
Track RAM usage and available memory.

Disk Monitoring
Check filesystem usage and storage availability.

Service Monitoring
Verify the status of critical systemd services.

Automated Reports
Generate reports containing:

Hostname
Operating system
CPU usage
Memory usage
Disk utilization
Service status
Monitoring timestamp
Architecture
VMware Infrastructure | v Linux Virtual Machines | +-- Ubuntu | +-- Rocky Linux | v Bash Monitoring Scripts | v System Health Reports

Skills Demonstrated
Linux Administration
Bash Automation
VMware Virtualization
Infrastructure Monitoring
systemd Management
System Troubleshooting
Reporting Automation
Author
Jean Marie Vianney DevOps / Linux System Administration
