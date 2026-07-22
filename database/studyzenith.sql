-- StudyZenith Complete Database
-- Designed & Developed by Rajeev Kumar
-- Compatible: MySQL 8+, MariaDB, phpMyAdmin, XAMPP, Hostinger, cPanel, InfinityFree

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS studyzenith CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE studyzenith;

-- ---------------------------------------------------------------------------
-- Users & Auth (admins use users.role = superadmin | admin)
-- ---------------------------------------------------------------------------
DROP TABLE IF EXISTS video_progress;
DROP TABLE IF EXISTS favourites;
DROP TABLE IF EXISTS bookmarks;
DROP TABLE IF EXISTS download_history;
DROP TABLE IF EXISTS notifications;
DROP TABLE IF EXISTS activity_logs;
DROP TABLE IF EXISTS download_permissions;
DROP TABLE IF EXISTS batch_updates;
DROP TABLE IF EXISTS announcements;
DROP TABLE IF EXISTS resources;
DROP TABLE IF EXISTS assignments;
DROP TABLE IF EXISTS dpp;
DROP TABLE IF EXISTS practice_sheets;
DROP TABLE IF EXISTS notes;
DROP TABLE IF EXISTS pdfs;
DROP TABLE IF EXISTS lectures;
DROP TABLE IF EXISTS chapters;
DROP TABLE IF EXISTS subjects;
DROP TABLE IF EXISTS batches;
DROP TABLE IF EXISTS platforms;
DROP TABLE IF EXISTS settings;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  avatar VARCHAR(500) DEFAULT NULL,
  role ENUM('user', 'admin', 'superadmin') NOT NULL DEFAULT 'user',
  email_verified TINYINT(1) NOT NULL DEFAULT 0,
  otp_code VARCHAR(10) DEFAULT NULL,
  otp_expires DATETIME DEFAULT NULL,
  google_id VARCHAR(255) DEFAULT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  last_login DATETIME DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_users_email (email),
  KEY idx_users_role (role),
  KEY idx_users_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- Website Settings
-- ---------------------------------------------------------------------------
CREATE TABLE settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL,
  setting_value TEXT,
  setting_group VARCHAR(50) NOT NULL DEFAULT 'general',
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_settings_key (setting_key),
  KEY idx_settings_group (setting_group)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- Content Hierarchy
-- ---------------------------------------------------------------------------
CREATE TABLE platforms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  description TEXT,
  logo VARCHAR(500) DEFAULT NULL,
  banner VARCHAR(500) DEFAULT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_platforms_slug (slug),
  KEY idx_platforms_active (is_active),
  KEY idx_platforms_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE batches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  platform_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  description TEXT,
  thumbnail VARCHAR(500) DEFAULT NULL,
  banner VARCHAR(500) DEFAULT NULL,
  overview TEXT,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_batch_slug (platform_id, slug),
  KEY idx_batches_platform (platform_id),
  KEY idx_batches_active (is_active),
  CONSTRAINT fk_batches_platform FOREIGN KEY (platform_id) REFERENCES platforms(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE subjects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  batch_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  description TEXT,
  icon VARCHAR(500) DEFAULT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_subject_slug (batch_id, slug),
  KEY idx_subjects_batch (batch_id),
  KEY idx_subjects_active (is_active),
  CONSTRAINT fk_subjects_batch FOREIGN KEY (batch_id) REFERENCES batches(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE chapters (
  id INT AUTO_INCREMENT PRIMARY KEY,
  subject_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  description TEXT,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_chapter_slug (subject_id, slug),
  KEY idx_chapters_subject (subject_id),
  KEY idx_chapters_active (is_active),
  CONSTRAINT fk_chapters_subject FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE lectures (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chapter_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  description TEXT,
  video_url VARCHAR(500) DEFAULT NULL,
  video_path VARCHAR(500) DEFAULT NULL,
  duration INT NOT NULL DEFAULT 0,
  thumbnail VARCHAR(500) DEFAULT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_lecture_slug (chapter_id, slug),
  KEY idx_lectures_chapter (chapter_id),
  KEY idx_lectures_active (is_active),
  CONSTRAINT fk_lectures_chapter FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- Chapter Content
-- ---------------------------------------------------------------------------
CREATE TABLE pdfs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chapter_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_size BIGINT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_pdfs_chapter (chapter_id),
  CONSTRAINT fk_pdfs_chapter FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chapter_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  content LONGTEXT,
  file_path VARCHAR(500) DEFAULT NULL,
  note_type ENUM('text', 'handwritten', 'file') NOT NULL DEFAULT 'text',
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_notes_chapter (chapter_id),
  CONSTRAINT fk_notes_chapter FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE practice_sheets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chapter_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_size BIGINT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_practice_sheets_chapter (chapter_id),
  CONSTRAINT fk_practice_sheets_chapter FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE dpp (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chapter_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_size BIGINT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_dpp_chapter (chapter_id),
  CONSTRAINT fk_dpp_chapter FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chapter_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_size BIGINT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_assignments_chapter (chapter_id),
  CONSTRAINT fk_assignments_chapter FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE resources (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chapter_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  resource_type ENUM('pdf','video','notes','zip','image','ebook','pyq','sample_paper','formula_sheet','certificate','other') NOT NULL DEFAULT 'other',
  file_path VARCHAR(500) NOT NULL,
  file_size BIGINT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_resources_chapter (chapter_id),
  KEY idx_resources_type (resource_type),
  CONSTRAINT fk_resources_chapter FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- Batch Communication
-- ---------------------------------------------------------------------------
CREATE TABLE announcements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  batch_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_announcements_batch (batch_id),
  CONSTRAINT fk_announcements_batch FOREIGN KEY (batch_id) REFERENCES batches(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE batch_updates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  batch_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_batch_updates_batch (batch_id),
  CONSTRAINT fk_batch_updates_batch FOREIGN KEY (batch_id) REFERENCES batches(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- Downloads & Permissions
-- ---------------------------------------------------------------------------
CREATE TABLE download_permissions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resource_type ENUM('global','platform','batch','subject','chapter','lecture','file') NOT NULL DEFAULT 'global',
  resource_id INT DEFAULT NULL,
  file_type ENUM('video','pdf','notes','handwritten','dpp','assignment','practice_sheet','resource','zip','image','certificate','pyq','sample_paper','ebook','formula_sheet','all') NOT NULL DEFAULT 'all',
  download_enabled TINYINT(1) NOT NULL DEFAULT 1,
  login_required TINYINT(1) NOT NULL DEFAULT 0,
  is_free TINYINT(1) NOT NULL DEFAULT 1,
  max_downloads INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_download_permissions_type (resource_type, resource_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE download_history (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT DEFAULT NULL,
  file_type VARCHAR(50) NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  resource_id INT DEFAULT NULL,
  ip_address VARCHAR(45) DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_download_history_user (user_id),
  KEY idx_download_history_created (created_at),
  CONSTRAINT fk_download_history_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- User Engagement
-- ---------------------------------------------------------------------------
CREATE TABLE favourites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  batch_id INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_favourite (user_id, batch_id),
  KEY idx_favourites_batch (batch_id),
  CONSTRAINT fk_favourites_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_favourites_batch FOREIGN KEY (batch_id) REFERENCES batches(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE bookmarks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  resource_type ENUM('lecture','pdf','notes','chapter','batch') NOT NULL,
  resource_id INT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_bookmark (user_id, resource_type, resource_id),
  KEY idx_bookmarks_user (user_id),
  CONSTRAINT fk_bookmarks_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE video_progress (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  lecture_id INT NOT NULL,
  progress_seconds INT NOT NULL DEFAULT 0,
  completed TINYINT(1) NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_video_progress (user_id, lecture_id),
  KEY idx_video_progress_lecture (lecture_id),
  CONSTRAINT fk_video_progress_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_video_progress_lecture FOREIGN KEY (lecture_id) REFERENCES lectures(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------------
-- Notifications & Logs
-- ---------------------------------------------------------------------------
CREATE TABLE notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT DEFAULT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  notification_type ENUM('lecture','pdf','notes','announcement','system') NOT NULL DEFAULT 'system',
  resource_id INT DEFAULT NULL,
  is_read TINYINT(1) NOT NULL DEFAULT 0,
  is_global TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_notifications_user (user_id),
  KEY idx_notifications_read (is_read),
  KEY idx_notifications_global (is_global),
  CONSTRAINT fk_notifications_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE activity_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT DEFAULT NULL,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50) DEFAULT NULL,
  entity_id INT DEFAULT NULL,
  details TEXT,
  ip_address VARCHAR(45) DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_activity_logs_user (user_id),
  KEY idx_activity_logs_action (action),
  KEY idx_activity_logs_created (created_at),
  CONSTRAINT fk_activity_logs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- ---------------------------------------------------------------------------
-- Default Admin (admin@studyzenith.com / Admin@123)
-- ---------------------------------------------------------------------------
INSERT INTO users (name, email, password, role, email_verified, is_active) VALUES
('Rajeev Kumar', 'admin@studyzenith.com', '$2y$12$xt.cBY96aQzkKUwF8S4.wu/xnmDM8hCn5sUS9lpsNhJSLgQO8uk9m', 'superadmin', 1, 1);

-- ---------------------------------------------------------------------------
-- Default Website Settings
-- ---------------------------------------------------------------------------
INSERT INTO settings (setting_key, setting_value, setting_group) VALUES
('site_name', 'StudyZenith', 'general'),
('site_tagline', 'Reach Your Academic Zenith', 'general'),
('site_logo', '/assets/logo.svg', 'general'),
('theme', 'dark', 'appearance'),
('footer_text', 'Designed & Developed by Rajeev Kumar - Founder & Full Stack Developer - StudyZenith', 'general'),
('seo_title', 'StudyZenith - Premium Educational Platform', 'seo'),
('seo_description', 'StudyZenith is a premium educational platform for competitive exam preparation.', 'seo'),
('seo_keywords', 'education, learning, batches, lectures, study, JEE, NEET', 'seo'),
('google_login_enabled', '0', 'auth'),
('otp_enabled', '0', 'auth'),
('email_verification_required', '0', 'auth'),
('download_enabled', '1', 'downloads'),
('analytics_code', '', 'analytics');

INSERT INTO download_permissions (resource_type, file_type, download_enabled, login_required, is_free, max_downloads) VALUES
('global', 'all', 1, 0, 1, 0);

-- ---------------------------------------------------------------------------
-- Sample Content: Platform → Batch → Subject → Chapter → Lecture
-- ---------------------------------------------------------------------------
INSERT INTO platforms (name, slug, description, is_active, sort_order) VALUES
('Physics Wallah', 'physics-wallah', 'India''s largest ed-tech platform for JEE, NEET and board exams.', 1, 1),
('Next Toppers', 'next-toppers', 'Premium coaching for competitive exam preparation.', 1, 2),
('Vibrant Academy', 'vibrant-academy', 'Excellence in IIT-JEE and NEET coaching.', 1, 3),
('Unacademy', 'unacademy', 'Learn from India''s top educators.', 1, 4),
('Allen', 'allen', 'Leading coaching institute for medical and engineering.', 1, 5);

INSERT INTO batches (platform_id, name, slug, description, overview, is_active, sort_order) VALUES
(1, 'JEE 2025 Batch', 'jee-2025', 'Complete JEE Main & Advanced preparation batch for 2025.', 'Structured curriculum with daily lectures, DPP, and test series.', 1, 1),
(1, 'NEET 2025 Batch', 'neet-2025', 'Complete NEET UG preparation batch for 2025.', 'Biology, Physics, Chemistry with NCERT-focused approach.', 1, 2);

INSERT INTO subjects (batch_id, name, slug, description, is_active, sort_order) VALUES
(1, 'Physics', 'physics', 'Complete Physics for JEE Main & Advanced.', 1, 1),
(1, 'Chemistry', 'chemistry', 'Organic, Inorganic & Physical Chemistry.', 1, 2),
(1, 'Mathematics', 'mathematics', 'Calculus, Algebra, Coordinate Geometry & more.', 1, 3);

INSERT INTO chapters (subject_id, name, slug, description, is_active, sort_order) VALUES
(1, 'Mechanics', 'mechanics', 'Units, dimensions, kinematics, laws of motion, work, energy and power.', 1, 1),
(1, 'Thermodynamics', 'thermodynamics', 'Heat, temperature, laws of thermodynamics and kinetic theory.', 1, 2),
(2, 'Organic Chemistry', 'organic-chemistry', 'Hydrocarbons, functional groups, and reaction mechanisms.', 1, 1);

INSERT INTO lectures (chapter_id, title, slug, description, video_url, duration, sort_order, is_active) VALUES
(1, 'Introduction to Mechanics', 'introduction-to-mechanics', 'Fundamentals of mechanics, SI units, and dimensional analysis.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 3600, 1, 1),
(1, 'Newton''s Laws of Motion', 'newtons-laws-of-motion', 'Detailed explanation of all three laws with solved examples.', NULL, 4200, 2, 1),
(2, 'First Law of Thermodynamics', 'first-law-thermodynamics', 'Internal energy, heat, work and the first law.', NULL, 3000, 1, 1);

INSERT INTO pdfs (chapter_id, title, file_path, file_size, sort_order, is_active) VALUES
(1, 'Mechanics Formula Sheet', '/uploads/pdfs/sample-mechanics-formulas.pdf', 524288, 1, 1);

INSERT INTO notes (chapter_id, title, content, note_type, sort_order, is_active) VALUES
(1, 'Mechanics Quick Notes', 'Key points:\n1. Velocity = displacement / time\n2. Acceleration = change in velocity / time\n3. F = ma (Newton''s Second Law)', 'text', 1, 1);

INSERT INTO announcements (batch_id, title, content, is_active) VALUES
(1, 'Welcome to JEE 2025 Batch', 'Welcome students! New lectures will be uploaded every week. Check the dashboard for updates.', 1);

INSERT INTO batch_updates (batch_id, title, content, is_active) VALUES
(1, 'Week 1 Schedule Published', 'Mechanics lectures and DPP for Week 1 are now available in the Physics subject.', 1);

INSERT INTO notifications (title, message, notification_type, is_global, is_read) VALUES
('Welcome to StudyZenith', 'Your premium learning platform is ready. Explore batches and start learning today!', 'system', 1, 0);
