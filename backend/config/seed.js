const bcrypt = require('bcryptjs');
const pool = require('./database');

async function seed() {
  try {
    const hash = await bcrypt.hash('Admin@123', 12);
    await pool.query(
      `INSERT INTO users (name, email, password, role, email_verified, is_active)
       VALUES (?, ?, ?, 'superadmin', 1, 1)
       ON DUPLICATE KEY UPDATE password = VALUES(password), role = 'superadmin', is_active = 1`,
      ['Rajeev Kumar', 'admin@studyzenith.com', hash]
    );

    const [[{ count: platformCount }]] = await pool.query('SELECT COUNT(*) as count FROM platforms');
    if (platformCount === 0) {
      const platformData = [
        ['Physics Wallah', 'physics-wallah', "India's largest ed-tech platform for JEE, NEET and board exams."],
        ['Next Toppers', 'next-toppers', 'Premium coaching for competitive exam preparation.'],
        ['Vibrant Academy', 'vibrant-academy', 'Excellence in IIT-JEE and NEET coaching.'],
        ['Unacademy', 'unacademy', "Learn from India's top educators."],
        ['Allen', 'allen', 'Leading coaching institute for medical and engineering.'],
      ];
      for (const [name, slug, desc] of platformData) {
        await pool.query('INSERT INTO platforms (name, slug, description) VALUES (?, ?, ?)', [name, slug, desc]);
      }
    }

    const [[{ count: batchCount }]] = await pool.query('SELECT COUNT(*) as count FROM batches');
    if (batchCount === 0) {
      const [[pw]] = await pool.query("SELECT id FROM platforms WHERE slug = 'physics-wallah' LIMIT 1");
      if (pw) {
        const [batchResult] = await pool.query(
          'INSERT INTO batches (platform_id, name, slug, description, overview) VALUES (?, ?, ?, ?, ?)',
          [pw.id, 'JEE 2025 Batch', 'jee-2025', 'Complete JEE Main & Advanced preparation.', 'Structured curriculum with daily lectures and DPP.']
        );
        const batchId = batchResult.insertId;
        const [subjectResult] = await pool.query(
          'INSERT INTO subjects (batch_id, name, slug, description) VALUES (?, ?, ?, ?)',
          [batchId, 'Physics', 'physics', 'Complete Physics for JEE.']
        );
        const [chapterResult] = await pool.query(
          'INSERT INTO chapters (subject_id, name, slug, description) VALUES (?, ?, ?, ?)',
          [subjectResult.insertId, 'Mechanics', 'mechanics', 'Kinematics, laws of motion, work and energy.']
        );
        await pool.query(
          'INSERT INTO lectures (chapter_id, title, slug, description, duration) VALUES (?, ?, ?, ?, ?)',
          [chapterResult.insertId, 'Introduction to Mechanics', 'introduction-to-mechanics', 'Fundamentals of mechanics.', 3600]
        );
      }
    }

    const [[{ count: settingsCount }]] = await pool.query('SELECT COUNT(*) as count FROM settings');
    if (settingsCount === 0) {
      const defaults = [
        ['site_name', 'StudyZenith', 'general'],
        ['site_tagline', 'Reach Your Academic Zenith', 'general'],
        ['site_logo', '/assets/logo.svg', 'general'],
        ['theme', 'dark', 'appearance'],
        ['download_enabled', '1', 'downloads'],
      ];
      for (const [key, value, group] of defaults) {
        await pool.query('INSERT INTO settings (setting_key, setting_value, setting_group) VALUES (?, ?, ?)', [key, value, group]);
      }
    }

    const [[{ count: permCount }]] = await pool.query('SELECT COUNT(*) as count FROM download_permissions');
    if (permCount === 0) {
      await pool.query(
        "INSERT INTO download_permissions (resource_type, file_type, download_enabled, login_required, is_free) VALUES ('global', 'all', 1, 0, 1)"
      );
    }

    console.log('Seed completed successfully');
    console.log('Admin: admin@studyzenith.com / Admin@123');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
