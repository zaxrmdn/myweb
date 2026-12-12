export const PROFILE = {
  name: 'Zakaria',
  role: 'System Administrator, DevOps & Cloud Engineer',
  summary:
    'Menangani administrasi server Linux, otomasi infrastruktur, pipeline CI/CD, dan operasional cloud. Berfokus pada keandalan sistem, konfigurasi yang terdokumentasi rapi, serta pemecahan masalah berbasis akar penyebab.',
  photos: [
    {
      label: 'Fig 1.1',
      src: 'assets/avatar.jpg',
      caption: 'Fig 1.1 — Zakaria (Infrastructure & Cloud Operations)'
    },
    {
      label: 'Fig 1.2',
      src: 'assets/homelab.jpg',
      caption: 'Fig 1.2 — Workstation & homelab setup untuk uji coba Linux & Ansible'
    }
  ],
  experience: [
    {
      period: '2024 — Sekarang',
      role: 'Cloud & Infrastructure Engineer',
      org: 'PT Contoh Infrastruktur Nusantara',
      notes: [
        'Mengelola ketersediaan server production, jadwal backup otomatis, dan hardening sistem Linux.',
        'Menyusun templat Infrastructure as Code agar penyediaan lingkungan baru berjalan konsisten.'
      ]
    },
    {
      period: '2022 — 2024',
      role: 'DevOps / System Administrator',
      org: 'CV Layanan Digital Mandiri',
      notes: [
        'Membangun alur build dan rilis otomatis untuk layanan web dan API.',
        'Menyiapkan pemantauan metrik, agregasi log, dan panduan penanganan insiden harian.'
      ]
    }
  ],
  stack: [
    { category: 'OS & Networking', items: 'Ubuntu, Debian, RHEL, Nginx, HAProxy, DNS, TLS, WireGuard' },
    { category: 'Containers & Cloud', items: 'Docker, Kubernetes, AWS, GCP, Linux VPS' },
    { category: 'Automation & IaC', items: 'Terraform / OpenTofu, Ansible, Bash, Python' },
    { category: 'Observability', items: 'Prometheus, Grafana, Loki, journalctl' }
  ],
  contact: {
    email: 'zakaria@example.com',
    github: 'https://github.com/username-kamu',
    linkedin: 'https://linkedin.com/in/username-kamu'
  }
};