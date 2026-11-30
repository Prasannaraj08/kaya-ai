/**
 * Seed Data for Workshops and Verified Certificates
 * Universal learning platform data layer. Domains are pure runtime data.
 * Zero tutor images, zero learner emails, zero phone numbers stored.
 */

export const INITIAL_WORKSHOPS = [
  {
    id: 'ws-001',
    title: 'Foundations of AI Datasets: Curation & Cleaning',
    slug: 'ai-datasets-curation-cleaning',
    domain: 'AI Datasets',
    durationDays: 4,
    dailyTime: '7:00 PM – 8:30 PM IST',
    // Scheduled in future relative to typical current dates
    startDate: '2026-12-10T13:30:00Z',
    endDate: '2026-12-13T15:00:00Z',
    registrationClosesAt: '2026-12-09T18:29:59Z',
    fee: 1499,
    tutorName: 'Aarav Sharma',
    tutorRole: 'Staff ML Data Engineer',
    summary: 'Master the craft of building benchmark-quality training datasets from messy real-world sources.',
    whatYouBuild: 'An end-to-end dataset curation and validation pipeline published in your public GitHub repository with test fixtures and documentation.',
    registerUrl: 'https://forms.google.com/example-ai-datasets',
    dayOutline: [
      {
        day: 1,
        title: 'Data Collection & Multi-Source Ingestion',
        topics: ['Ethical scraping protocols', 'API rate limiting & retries', 'Streaming parsers for JSON and Parquet']
      },
      {
        day: 2,
        title: 'Quality Auditing & Anomaly Detection',
        topics: ['Label noise identification', 'Distribution drift checks', 'Outlier metrics with z-score and IQR']
      },
      {
        day: 3,
        title: 'Deduplication & Privacy Sanitization',
        topics: ['MinHash LSH deduplication', 'Automated PII scrubbing', 'Synthetic noise injection for test sets']
      },
      {
        day: 4,
        title: 'Schema Validation & GitHub Publishing',
        topics: ['Pydantic and Pandera contracts', 'GitHub Actions automated verification', 'Tutor evaluation review']
      }
    ]
  },
  {
    id: 'ws-002',
    title: 'Computer Vision: Image Processing from Scratch',
    slug: 'computer-vision-image-processing',
    domain: 'Image Processing',
    durationDays: 3,
    dailyTime: '6:30 PM – 8:00 PM IST',
    startDate: '2026-12-18T13:00:00Z',
    endDate: '2026-12-20T14:30:00Z',
    registrationClosesAt: '2026-12-17T18:29:59Z',
    fee: 1299,
    tutorName: 'Priya Narayanan',
    tutorRole: 'Senior Computer Vision Researcher',
    summary: 'Build high-performance 2D spatial filtering, edge detection, and morphology pipelines from mathematical primitives.',
    whatYouBuild: 'A lightweight C++/Python image processing kernel with zero heavy dependencies published to your GitHub profile.',
    registerUrl: 'https://forms.google.com/example-image-proc',
    dayOutline: [
      {
        day: 1,
        title: 'Pixel Geometry & Color Spaces',
        topics: ['RGB to HSV/Lab mathematical mappings', 'Gamma correction', 'Histogram equalization']
      },
      {
        day: 2,
        title: 'Spatial Convolutions & Kernel Design',
        topics: ['Gaussian blurring from first principles', 'Sobel & Laplacian operators', 'Canny edge detector']
      },
      {
        day: 3,
        title: 'Morphological Operations & Tutor Check',
        topics: ['Dilation, erosion, opening and closing', 'Connected components labeling', 'GitHub project review']
      }
    ]
  },
  {
    id: 'ws-003',
    title: 'High-Throughput Data Structures & Systems',
    slug: 'high-throughput-dsa-systems',
    domain: 'DSA & Systems',
    durationDays: 5,
    dailyTime: '8:00 PM – 9:30 PM IST',
    // Marked in the past so learners can see a completed workshop example
    startDate: '2026-10-01T14:30:00Z',
    endDate: '2026-10-05T16:00:00Z',
    registrationClosesAt: '2026-09-30T18:29:59Z',
    fee: 1999,
    tutorName: 'Vikram Joshi',
    tutorRole: 'Principal Systems Architect',
    summary: 'Design lock-free ring buffers, cache-conscious trees, and custom memory allocators in modern systems languages.',
    whatYouBuild: 'A zero-allocation queue library benchmarked against standard library equivalents with published microbenchmarks.',
    registerUrl: 'https://forms.google.com/example-dsa-systems',
    dayOutline: [
      {
        day: 1,
        title: 'Memory Hierarchy & CPU Cache Lines',
        topics: ['Cache coherence (MESI)', 'False sharing mitigation', 'Sequential vs pointer-chasing access']
      },
      {
        day: 2,
        title: 'Atomic Primitives & Memory Orderings',
        topics: ['Compare-And-Swap (CAS)', 'Acquire-Release semantics', 'Instruction reordering']
      },
      {
        day: 3,
        title: 'Single-Producer Single-Consumer (SPSC) Ring Buffer',
        topics: ['Ring pointer masking', 'Compiler memory barriers', 'Throughput saturation tests']
      },
      {
        day: 4,
        title: 'B-Tree & Cache-Conscious Node Layouts',
        topics: ['SIMD search in node keys', 'Branch prediction optimization', 'Page alignment']
      },
      {
        day: 5,
        title: 'Benchmark Suite & Final Certification',
        topics: ['Criterion benchmarking', 'Automated tutor validation', 'Certificate issuance']
      }
    ]
  }
];

export const INITIAL_CERTIFICATES = [
  {
    certificateId: 'CERT-2026-AID-001',
    learnerName: 'Rohan Mehta',
    workshopTitle: 'Foundations of AI Datasets: Curation & Cleaning',
    issueDate: '2026-10-15',
    projectUrl: 'https://github.com/rohanmehta-dev/ai-dataset-curator-pipeline'
  },
  {
    certificateId: 'CERT-2026-AID-002',
    learnerName: 'Ananya Deshmukh',
    workshopTitle: 'Foundations of AI Datasets: Curation & Cleaning',
    issueDate: '2026-10-15',
    projectUrl: 'https://github.com/ananya-d/benchmark-dataset-sanitizer'
  },
  {
    certificateId: 'CERT-2026-DSA-001',
    learnerName: 'Siddharth Varma',
    workshopTitle: 'High-Throughput Data Structures & Systems',
    issueDate: '2026-10-06',
    projectUrl: 'https://github.com/siddharth-v/lockfree-spsc-buffer'
  }
];
