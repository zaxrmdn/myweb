export const PROFILE = {
  handle: 'zakaria',
  role: 'SysAdmin · DevOps · Cloud Engineer',
  location: 'Jakarta, ID',
  summary:
    'Mengelola server Linux, otomasi infrastruktur, pipeline CI/CD, dan workload cloud dengan fokus pada stabilitas, dokumentasi yang jelas, serta operasional yang minim kejutan.',
  photos: [
    {
      id: 'portrait',
      title: 'portrait.jpg',
      caption: 'Profile photo — Zakaria (Infrastructure & Cloud Operations)',
      src: 'assets/avatar.jpg',
      // Fallback otomatis jika file assets/avatar.jpg belum dipasang
      fallbackText: '[ FOTO PROFIL: taruh file di assets/avatar.jpg ]'
    },
    {
      id: 'desk',
      title: 'homelab-desk.jpg',
      caption: 'Workstation & terminal setup untuk eksperimen Linux, Ansible, dan monitoring',
      src: 'assets/homelab.jpg',
      fallbackText: '[ FOTO SETUP: taruh file di assets/homelab.jpg ]'
    }
  ],
  experience: [
    {
      period: '2024 — sekarang',
      title: 'Cloud & Infrastructure Engineer',
      org: 'PT Contoh Infrastruktur Nusantara',
      notes: [
        'Menjaga ketersediaan VM/container production, backup otomatis, dan hardening OS Linux.',
        'Menyusun modul IaC dan standar konfigurasi agar provisioning lingkungan baru konsisten.'
      ]
    },
    {
      period: '2022 — 2024',
      title: 'DevOps / System Administrator',
      org: 'CV Layanan Digital Mandiri',
      notes: [
        'Mengotomasi proses build, pengujian, dan rilis aplikasi lintas staging dan production.',
        'Menyusun alerting, log aggregation, dan runbook penanganan gangguan rutin.'
      ]
    }
  ],
  stack: {
    'os & net': ['Ubuntu / Debian / RHEL', 'Nginx / HAProxy', 'DNS, TLS, Firewall, WireGuard'],
    'containers & cloud': ['Docker', 'Kubernetes', 'AWS / GCP / VPS'],
    'automation & iac': ['Terraform / OpenTofu', 'Ansible', 'Bash / Python'],
    'observability': ['Prometheus', 'Grafana', 'Loki / journalctl']
  },
  certsAndFocus: [
    'Linux System Administration & Hardening',
    'Infrastructure as Code & Configuration Management',
    'High Availability, Backup & Disaster Recovery',
    'Monitoring, Alerting & Root-Cause Troubleshooting'
  ],
  contact: {
    email: 'zakaria@example.com',
    github: 'https://github.com/username-kamu',
    linkedin: 'https://linkedin.com/in/username-kamu'
  }
};