export const PROFILE = {
  name: 'Zakaria',
  role: 'System Administrator, DevOps & Cloud Engineer',
  summary:
    'Menangani administrasi server Linux, otomasi infrastruktur, pipeline CI/CD, dan operasional cloud. Berfokus pada keandalan sistem, konfigurasi yang terdokumentasi rapi, serta pemecahan masalah berbasis akar penyebab.',
  photo: {
    src: 'assets/avatar.jpg',
    caption: 'Fig 1.1 — Zakaria'
  },
  socials: [
    {
      id: 'email',
      label: 'email',
      href: 'mailto:zakaria@example.com',
      external: false
    },
    {
      id: 'github',
      label: 'github',
      href: 'https://github.com/username-kamu',
      external: true
    },
    {
      id: 'linkedin',
      label: 'linkedin',
      href: 'https://linkedin.com/in/username-kamu',
      external: true
    },
    {
      id: 'x',
      label: 'x / twitter',
      href: 'https://x.com/username-kamu',
      external: true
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
  blog: [
    {
      slug: 'linux-backup-checklist',
      date: '2026-08-14',
      title: 'Checklist Backup & Uji Restore Server Linux Sebelum Rilis Besar',
      paragraphs: [
        'Backup yang tidak pernah diuji restore sering kali baru ketahuan bermasalah saat insiden terjadi. Biasakan memisahkan jadwal snapshot volume dengan backup konfigurasi dan database yang terverifikasi.',
        'Simpan catatan langkah pemulihan singkat di dekat server agar siapa pun yang bertugas saat on-call bisa mengeksekusinya tanpa menebak-nebak urutan perintah.'
      ]
    },
    {
      slug: 'reverse-proxy-timeouts',
      date: '2026-05-02',
      title: 'Mengurai Timeout di Reverse Proxy dan Upstream Aplikasi',
      paragraphs: [
        'Saat pengguna melaporkan error 502 atau 504 secara berkala, periksa kecocokan nilai timeout antara load balancer, reverse proxy, dan aplikasi backend—serta batas koneksi konkurensi di OS.',
        'Log akses dengan durasi upstream sangat membantu membedakan apakah lambatnya berasal dari jaringan, antrean worker, atau kueri lambat di sisi aplikasi.'
      ]
    }
  ]
};